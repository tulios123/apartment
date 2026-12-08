/**
 * Automatic reading of uploaded documents (the extract-* edge functions) is OFF.
 *
 * Owner's decision (08.12.2026): every read is a billed Claude API call, and filling the
 * fields by hand is enough — so no screen offers it. Uploads still work and are filed as
 * documents; nothing is sent to the model. Flip to `true` to bring the reading back
 * (the edge functions and their code paths are left in place, just unreachable).
 */
export const AI_EXTRACTION_ENABLED = false

/** The note shown wherever a document is uploaded while reading is off. */
export const NO_AUTO_READ_NOTE = 'אין קריאה אוטומטית של המסמך — הוא נשמר בתיק, ואת הפרטים ממלאים ידנית.'
