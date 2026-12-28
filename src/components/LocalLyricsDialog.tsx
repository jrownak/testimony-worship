import { useEffect, useId, useRef, useState } from 'react';
import type { Song } from '../types/content';
import {
  clearLocalLyrics,
  exportLocalLyricsJson,
  getLocalLyricsRaw,
  importLocalLyricsJson,
  saveLocalLyricsRaw,
} from '../utils/localLyrics';

interface LocalLyricsDialogProps {
  song: Song;
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
}

export function LocalLyricsDialog({
  song,
  open,
  onClose,
  onSaved,
}: LocalLyricsDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const [draft, setDraft] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setDraft(getLocalLyricsRaw(song.slug));
      setStatusMessage(null);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open, song.slug]);

  // Fallback for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handleSave = () => {
    saveLocalLyricsRaw(song.slug, draft);
    onSaved();
    dialogRef.current?.close();
  };

  const handleClear = () => {
    clearLocalLyrics(song.slug);
    setDraft('');
    onSaved();
    setStatusMessage('Cleared local lyrics for this song on this device.');
  };

  const handleExport = () => {
    const json = exportLocalLyricsJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'testimony-worship-local-lyrics.json';
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Exported your device-only lyrics pack (.json).');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const count = importLocalLyricsJson(text);
      setDraft(getLocalLyricsRaw(song.slug));
      onSaved();
      setStatusMessage(
        `Imported offline lyrics for ${count} song${count === 1 ? '' : 's'} onto this device.`
      );
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? err.message : 'Could not read that JSON file.'
      );
    } finally {
      e.target.value = '';
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="tw-dialog"
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = '';
        }
        onClose();
      }}
    >
      <div className="tw-dialog__header">
        <div>
          <p className="eyebrow">Device-Only Offline Lyrics</p>
          <h1 id={titleId} className="tw-dialog__title">
            {song.title}
          </h1>
        </div>
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close offline lyrics dialog"
        >
          Close
        </button>
      </div>

      <div className="tw-dialog__body">
        <p className="muted" style={{ fontSize: '0.9rem' }}>
          To respect copyright, lyrics for this song are not hosted publicly.
          You can paste lyrics below for personal study or a local piano-station
          device. They are stored <strong>only in this browser’s local storage</strong>{' '}
          and work completely offline.
        </p>

        <div className="btn-row">
          <a
            href={song.officialLyricsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--soft btn--sm"
          >
            Open Official Lyrics Page ↗
          </a>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={handleExport}
          >
            Export Device Pack (.json)
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => fileInputRef.current?.click()}
          >
            Import Pack (.json)
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="sr-only"
          />
        </div>

        <label htmlFor="local-lyrics-textarea" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
          Lyrics (use blank lines between stanzas; optional headings like [Verse 1] or [Chorus])
        </label>
        <textarea
          id="local-lyrics-textarea"
          className="textarea"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={'[Verse 1]\nPaste lyrics here for offline Sing-Along Mode...\n\n[Chorus]\n...'}
          autoFocus
        />

        {statusMessage && (
          <p role="status" className="tag tag--sage" style={{ alignSelf: 'flex-start' }}>
            {statusMessage}
          </p>
        )}
      </div>

      <div className="tw-dialog__footer">
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={handleClear}
        >
          Clear This Song
        </button>
        <div className="btn-row">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => dialogRef.current?.close()}
          >
            Cancel
          </button>
          <button type="button" className="btn btn--primary" onClick={handleSave}>
            Save Offline on This Device
          </button>
        </div>
      </div>
    </dialog>
  );
}
