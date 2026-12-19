---
sidebar_label: Calculation and limits
---
# Budget for the answer first

The [NVIDIA technical report, page 3](https://research.nvidia.com/labs/nemotron/files/NVIDIA-Nemotron-3-Omni-report.pdf#page=3) estimates that the audio encoder produces about 12.5 tokens per second. That gives us a way to estimate input size before uploading a recording.

## Worked example

The numbers below are planning assumptions. Check your serving configuration for the actual context limit.

| Allocation | Tokens |
| --- | ---: |
| Request budget | 32,768 |
| Instructions and formatting | 1,024 |
| Answer | 3,072 |
| Available for audio | 28,672 |

Thirty minutes contains 1,800 seconds. Multiply by 12.5 to get 22,500 audio tokens. Subtract that from 28,672 and you have **6,172 tokens left**.

The calculator rounds token demand up and clip duration down to a whole second. It divides the recording by that clip duration and rounds up to get a minimum clip count.

## Before using the estimate

- If the endpoint imposes a shorter media limit, use that limit.
- For overlapping clips, count the repeated audio in both requests. Choose a pause between speakers when possible.
- For video, budget separately for visual tokens. For a transcript, use the text tokenizer instead.
- Compare a short sample with the processor’s actual token count. Increase the reserve if the measured input exceeds the estimate.

The planner runs in your browser. It accepts numbers only and makes no model calls.
