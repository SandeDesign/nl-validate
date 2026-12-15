# nl-validate

Validation for Dutch business identifiers, in TypeScript, without dependencies.

| Function | Checks |
|---|---|
| `isIban(s)` | Country length and the ISO 7064 mod-97 checksum |
| `formatIban(s)` | `"nl91abna0417164300"` → `"NL91 ABNA 0417 1643 00"` |
| `isKvk(s)` | KvK (Chamber of Commerce) number: eight digits |
| `isVatNumber(s)` | Dutch VAT id (btw-id) `NL123456789B01`: the mod-97 check for numbers issued since 2020, or the older eleven test |
| `isBsn(s)` | Citizen service number: the eleven test |
| `isPostcode(s)` / `formatPostcode(s)` | `1234 AB`, never starting with 0, never SA, SD or SS |

Input may contain spaces, dots and dashes, and any case. No function throws.

```ts
import { isIban, isVatNumber, formatPostcode } from "nl-validate";

isIban("NL91 ABNA 0417 1643 00");   // true
isVatNumber("NL000099998B57");       // true
formatPostcode("1012ab");            // "1012 AB"
```

## Install

```sh
npm install github:SandeDesign/nl-validate
```

## Develop

```sh
npm install
npm test
```

A format check is not proof that a number exists: use the KvK and VIES services for that.

MIT licensed. Made by [SandeDesign](https://github.com/SandeDesign), who use these checks in their invoicing and bookkeeping products.
