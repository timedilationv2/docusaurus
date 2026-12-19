---
sidebar_label: Design decisions
---
# Why keep two copies?

A single text field works until a writer deletes the old departure time to enter a new one. If the passenger board reads that field directly, it briefly announces a ferry with no departure time.

The editor keeps a working copy. Publish replaces the reader’s copy and increments its revision in a single state change. A repeated click with identical text leaves the revision alone.

## Where the guide fits

Docusaurus builds the instructions from Markdown and MDX. The guide embeds a small HTML editor so the same example also runs independently. The editor and Node tests import the same publication rules. Changing a rule in one place changes both.

The tradeoff is that the embedded editor needs its own styles and a descriptive frame title. It also resets when you navigate away.

## What a shared newsroom would need

Two editors could open revision 4 and publish conflicting corrections. A server should check the expected revision before saving. If revision 5 already exists, show the newer text beside the second editor’s draft and let them reconcile the two. The local demo has no server, identity checks or durable history.
