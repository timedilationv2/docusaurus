---
sidebar_label: Data reference
---
# Read the published revision

A departure board needs the approved notice. In this demo, read `state.live` for the board and `state.draft` for the editor.

After one correction, the state looks like this.

```json
{
  "draft": "Last ferry to Westport leaves at 8:30 pm.",
  "live": "Last ferry to Westport leaves at 8:30 pm.",
  "revision": 2
}
```

| Field | Type | When it changes |
| --- | --- | --- |
| draft | string | Each edit, including spaces |
| live | string | Publish copies the trimmed draft |
| revision | integer | Starts at 1 and increases once per distinct publication |

## Publish from JavaScript

Run this from the project root with Node.js 22.

```sh
node --input-type=module <<'JS'
import {initial, publish} from './static/model.mjs'
const next = publish({...initial, draft:'Boarding closes at 8:20 pm.'})
console.log(next.revision, next.live)
JS
```

Expected output is `2 Boarding closes at 8:20 pm.` Blank or unchanged text returns the original state. The editor disables Publish in both cases.
