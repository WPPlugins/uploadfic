const { useContext, useRef, useState } = wp.element;
const { __, sprintf } = wp.i18n;

import { Upload, CheckCircle2, XCircle, AlertTriangle, RotateCcw } from 'lucide-react';

import SettingsContext from "../../Contexts/SettingsContext";
import { formatBytes } from '../../includes/functions';

// Category for a new custom type, from the detected MIME type.
const guessCategory = (mime) => {
  const top = String(mime).split('/')[0];
  if (['image', 'video', 'audio'].includes(top)) return top;
  if (/zip|rar|7z|tar|gzip|compressed|archive/.test(mime)) return 'archive';
  if (/json|xml|javascript|x-python|x-c/.test(mime)) return 'code';
  if (/pdf|word|excel|powerpoint|document|sheet|presentation|text\//.test(mime)) return 'document';
  return 'other';
};

/**
 * Upload checker: drop in a file to see whether it would be accepted, why not,
 * and fix it in one click. The file is checked on the server and never saved.
 */
export default function UploadChecker() {
  const { data, setData, handleSaveSettings } = useContext(SettingsContext);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [fixed, setFixed] = useState('');
  const input = useRef(null);

  const check = (file) => {
    if (!file) return;
    setBusy(true);
    setError('');
    setFixed('');
    setResult(null);

    const body = new FormData();
    body.append('action', 'uploadfic_check_file');
    body.append('nonce', uploadfic.nonce);
    body.append('file', file);

    fetch(uploadfic.ajaxUrl, { method: 'POST', body, credentials: 'same-origin' })
      .then((response) => response.json())
      .then((json) => {
        if (json && json.success) {
          setResult({ ...json.data, file });
        } else {
          setError((json && json.data) || __('The file could not be checked.', 'uploadfic'));
        }
      })
      .catch(() => setError(__('The file could not be checked. It may be larger than your server accepts.', 'uploadfic')))
      .finally(() => setBusy(false));
  };

  const save = (next, message) => {
    setData(next);
    handleSaveSettings(next, message).done(() => setFixed(message));
  };

  const applyFix = () => {
    const { ext, detected, action } = result;
    const mimes = data.mimes || [];

    if ('accept_alt' === action) {
      const alternates = { ...(data.mimeAlternates || {}) };
      alternates[ext] = [...new Set([...(alternates[ext] || []), detected])];
      save(
        { ...data, mimeAlternates: alternates },
        /* translators: 1: MIME type, 2: file extension */
        sprintf(__('.%2$s files detected as %1$s are now accepted.', 'uploadfic'), detected, ext)
      );
    } else if ('enable' === action) {
      save(
        { ...data, mimes: [...mimes, ext] },
        /* translators: %s: file extension */
        sprintf(__('.%s is now enabled.', 'uploadfic'), ext)
      );
    } else if ('add_custom' === action) {
      const custom = [
        ...(data.customMimes || []),
        { ext, mime: detected, desc: `${ext.toUpperCase()} ${__('File', 'uploadfic')}`, category: guessCategory(detected) },
      ];
      save(
        { ...data, customMimes: custom, mimes: [...mimes, ext] },
        /* translators: %s: file extension */
        sprintf(__('.%s was added as a custom type and enabled.', 'uploadfic'), ext)
      );
    }
  };

  const fixLabel = result && {
    /* translators: 1: MIME type, 2: file extension */
    accept_alt: sprintf(__('Also accept %1$s for .%2$s', 'uploadfic'), result.detected, result.ext),
    /* translators: %s: file extension */
    enable: sprintf(__('Enable .%s', 'uploadfic'), result.ext),
    /* translators: %s: file extension */
    add_custom: sprintf(__('Add .%s as a custom type', 'uploadfic'), result.ext),
  }[result.action];

  // Plain-language verdict.
  const verdict = () => {
    const { accepted, action, source, ext, detected, expected } = result;
    if ('blocked' === action) {
      return [
        'error',
        /* translators: %s: file extension */
        sprintf(__('.%s files are blocked for security reasons and can\'t be allowed.', 'uploadfic'), ext),
      ];
    }
    if ('unknown' === source) {
      return [
        'error',
        /* translators: %s: file extension */
        sprintf(__('WordPress doesn\'t know .%s files. Add it as a custom type to allow it.', 'uploadfic'), ext),
      ];
    }
    if ('enable' === action) {
      return [
        'error',
        /* translators: %s: file extension */
        sprintf(__('.%s is in Uploadfic\'s list but switched off.', 'uploadfic'), ext),
      ];
    }
    if (!accepted) {
      return [
        'error',
        detected
          /* translators: 1: detected MIME type, 2: expected MIME type */
          ? sprintf(__('WordPress reads this file as %1$s, but expects %2$s, so it says "Sorry, you are not allowed to upload this file type."', 'uploadfic'), detected, expected)
          : __('WordPress rejected this file, and your server can\'t tell its real type.', 'uploadfic'),
      ];
    }
    return ['ok', __('This file can be uploaded. Check below which roles can upload it.', 'uploadfic')];
  };

  const reset = () => {
    setResult(null);
    setError('');
    setFixed('');
    if (input.current) input.current.value = '';
  };

  return (
    <div className="ua-checker">
      {!result && (
        <label
          className={`ua-checker-drop ${dragging ? 'is-dragging' : ''} ${busy ? 'is-busy' : ''}`}
          onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            check(event.dataTransfer.files[0]);
          }}
        >
          <input ref={input} type="file" className="screen-reader-text" onChange={(event) => check(event.target.files[0])} disabled={busy} />
          <Upload size={28} />
          <strong>{busy ? __('Checking…', 'uploadfic') : __('Drop a file here, or click to choose one', 'uploadfic')}</strong>
          <span>{__('See why a file is refused and fix it in one click. The file is only checked, never saved.', 'uploadfic')}</span>
        </label>
      )}

      {error && <p className="ua-field-message is-error">{error}</p>}

      {result && (() => {
        const [state, text] = verdict();
        const Icon = 'ok' === state ? CheckCircle2 : XCircle;
        return (
          <div className={`ua-checker-result is-${state}`}>
            <div className="ua-checker-verdict">
              <Icon size={22} />
              <div>
                <strong>{result.filename}</strong>
                <span>{text}</span>
              </div>
              <button type="button" className="button-link" onClick={reset}>
                <RotateCcw size={14} /> {__('Check another file', 'uploadfic')}
              </button>
            </div>

            <dl className="ua-checker-facts">
              <div><dt>{__('Detected type', 'uploadfic')}</dt><dd><code>{result.detected || __('unknown', 'uploadfic')}</code></dd></div>
              <div><dt>{__('Expected type', 'uploadfic')}</dt><dd><code>{result.expected || '—'}</code></dd></div>
              <div><dt>{__('Also accepted', 'uploadfic')}</dt><dd>{result.alternates.length ? result.alternates.map((mime) => <code key={mime}>{mime}</code>) : '—'}</dd></div>
              <div><dt>{__('Size', 'uploadfic')}</dt><dd>{formatBytes(result.size)} <small>{sprintf(__('server max %s', 'uploadfic'), formatBytes(result.serverMax))}</small></dd></div>
            </dl>

            {fixLabel && !fixed && (
              <div className="ua-checker-fix">
                {'accept_alt' === result.action && (
                  <p>
                    <AlertTriangle size={14} />
                    {__('Only do this if you trust the file. It tells WordPress that this content is fine for this extension.', 'uploadfic')}
                  </p>
                )}
                <button type="button" className="ua-btn" onClick={applyFix}>{fixLabel}</button>
              </div>
            )}

            {fixed && (
              <div className="ua-checker-fixed">
                <CheckCircle2 size={16} /> {fixed}
                <button type="button" className="button-link" onClick={() => check(result.file)}>{__('Check again', 'uploadfic')}</button>
              </div>
            )}

            <table className="ua-checker-roles">
              <thead>
                <tr>
                  <th>{__('Role', 'uploadfic')}</th>
                  <th>{__('Can upload this file?', 'uploadfic')}</th>
                </tr>
              </thead>
              <tbody>
                {result.roles.filter((role) => role.canUpload).map((role) => {
                  let reason = __('Yes', 'uploadfic');
                  let ok = true;
                  if (!role.typeOk) {
                    ok = false;
                    reason = __('No: this type isn\'t allowed for this role', 'uploadfic');
                  } else if (!result.accepted) {
                    ok = false;
                    reason = __('No: the file\'s content doesn\'t match its type', 'uploadfic');
                  } else if (!role.sizeOk) {
                    ok = false;
                    /* translators: %s: size limit */
                    reason = sprintf(__('No: larger than this role\'s limit (%s)', 'uploadfic'), formatBytes(role.limit));
                  }
                  return (
                    <tr key={role.key}>
                      <td>{role.name}</td>
                      <td className={ok ? 'is-ok' : 'is-no'}>{reason}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );
      })()}
    </div>
  );
}
