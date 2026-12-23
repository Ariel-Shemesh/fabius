# Interactive media that survives a missing capability

Decide what the user must still be able to do with animation, sound or a newer platform feature unavailable. Make that path work first.

## Rive and other interactive assets

Read the supplied file's actual artboard, state machine and binding names with a compatible runtime. Record which application value owns each transition. Keep one instance for the mounted view, unsubscribe and dispose on teardown. If a file or runtime is missing, provide a static alternative and identify the untested binding. Do not fabricate an asset or claim playback from a screenshot.

For a saved-items toggle, keep the semantic button, label, focus and pending state in the application. Animate only after the save result. On rejection restore the previous value. Test repeated input, a late response after navigation, keyboard activation, reduced motion and load failure. Verify one persisted change per accepted action. Game outcomes stay in Ludus.

## Web feature selection

List the target browsers and versions. Consult current feature documentation and compatibility data for each required subfeature. Detect the actual capability where possible. Exercise both branches with the same user action and compare the accessible result, layout and focus. Record the versions exercised separately from documentation-based expectations.

## Speech production

For a VoiceStudio request distinguish transcription, narration and dubbing from a voice that acts. Confirm the source, allowed use of any likeness, target language, pronunciation and whether processing can leave the device. Check the actual model, network behavior and output rights independently. Work on a short authorized sample first. Preserve the original track and a time-coded transcript. Compare a proper name, a number and one quiet passage with the exported audio. If playback is unavailable, return a script or cue sheet and leave audio quality unverified.

Studied (2026-12-23) — Rive editor and [state machine documentation](https://rive.app/docs/runtimes/state-machines) as a commercial product. No assets, runtime or examples carried. VoiceStudio is an optional external application. See the source review for its separate license.

Informed by **modern-web-guidance-src** (GoogleChrome, Apache-2.0) at `c51a67c728c91a5ae30a541af1c99cfc36ed8673`, reviewed 2026-12-23. Fabius carries no upstream implementation. See credits/README.md.
