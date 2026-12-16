# Status

How a KubeSwift phase is shown: in the console and in docs. Every phase maps to one tone, and each tone has a shape, a colour and a class.

| Tone | Shape | Colour | Class | Means |
| --- | --- | --- | --- | --- |
| ready | Disc | `ok` | `.ks-tone-ready` | A healthy end state |
| progress | Chevron | `info` | `.ks-tone-progress` | Work under way that is expected to finish |
| warning | Triangle | `warn` | `.ks-tone-warning` | Waiting to start, or running but partly healthy |
| error | Diamond | `danger` | `.ks-tone-error` | Failed; needs a person |
| idle | Ring | `idle` | `.ks-tone-idle` | Inactive by choice |
| unknown | Three dashes | `idle` | `.ks-tone-unknown` | Unknown, or no report yet |

## Rules

- The phase word is always shown, as the API reports it. The shape and the colour repeat it.
- `Pending` is always warning, on every kind. The verb phases (`Importing`, `Pulling`, `StopAndCopy`, `Restoring` and the rest) are always progress.
- As a status shape, the chevron means work under way and nothing else.
- An empty phase shows a muted placeholder, not a status.
- Azure and citron are never states. Teal is only ever the colour of work under way.
- In diagrams, a state timeline keeps the diagram rules: in-progress states are dashed, the converged state is `accent`. Status shapes are for the console and docs, not diagram nodes.

## Phase map

Taken from the `status.phase` enums in the CRDs.

| Kind | ready | progress | warning | error | idle |
| --- | --- | --- | --- | --- | --- |
| `SwiftGuest` | `Running` | | `Pending`, `Scheduling` | `Failed` | `Stopped` |
| `SwiftImage` | `Ready` | `Importing`, `Validating`, `Preparing`, `Snapshotting` | `Pending` | `Failed` | |
| `SwiftKernel` | `Ready` | `Pulling` | `Pending` | `Failed` | |
| `SwiftMigration` | `Completed` | `Validating`, `Preparing`, `StopAndCopy`, `Resuming` | `Pending` | `Failed` | `Cancelled` |
| `SwiftSandbox` | `Running`, `Completed` | `Materializing`, `Exporting` | `Pending` | `Failed` | |
| `SwiftSandboxPool` | `Ready` | `Warming` | `Pending`, `Degraded` | | |
| `SwiftSnapshot` | `Ready` | `Capturing`, `Uploading` | `Pending` | `Failed` | |
| `SwiftRestore` | `Ready` | `Downloading`, `Restoring`, `Resuming` | `Pending` | `Failed` | |
| `SwiftVolumeAttachment` | `Attached` | `Attaching`, `Detaching` | `Pending` | `Failed` | |
| `SwiftGPUNode` | `Ready` | `Discovering` | | `Error` | |
| `SwiftSnapshotSchedule` | `Active` | | | | `Suspended` |

Kinds without a phase (`SwiftGuestPool`, `Cluster`, the policies and storage locations) report a `Ready` condition: `True` is ready, `False` is error, `Unknown` is unknown.

## The console today

The console ([kubeswift-ui](https://github.com/kubeswift-io/kubeswift-ui)) carries its own copy of the tokens and maps every phase once, in `src/styles.scss`, as this page does. Its copy is from before version 0.2.0, so two things differ from this page:

- It shows a phase as a coloured chip, without the shape.
- It uses the old token names. The old-to-new table is in [0005](adr/0005-azure-and-citron.md); the console moves over in one change of its own.
