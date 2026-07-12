# PrimeGear Academy

Standalone static website for PrimeGear Academy (cloned from the Atlasco Egypt `/primegear` page).

## Pages

| File | Description |
|------|-------------|
| `index.html` | PrimeGear Academy home (training & certifications) |
| `contact.html` | Contact Us with WhatsApp button + inquiry form |
| `privacy.html` | Privacy Policy |

## Local preview

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## WhatsApp placeholder

The Contact page WhatsApp button uses a placeholder number:

```
https://wa.me/REPLACE_WITH_WHATSAPP_NUMBER
```

Replace `REPLACE_WITH_WHATSAPP_NUMBER` in `contact.html` with the full international number (digits only, no `+` or spaces), e.g. `2012xxxxxxx`.

## Notes

- Forms are client-side only (success message; no backend).
- Contact details match Atlasco Egypt HQ (El-Obour).
- Logo uses a CSS text fallback (binary assets were not in the source repo).
