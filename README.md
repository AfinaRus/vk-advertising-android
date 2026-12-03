# Mail Android advertising prototype

Static, interactive **Android application** reconstruction from supplied visual references. This is separate from the [mobile web prototype](https://afinarus.github.io/vk-advertising/).

Open `index.html` or serve this directory as a static website. GitHub Pages serves the repository root from `master`. No build, third-party scripts, remote assets, analytics, backend or account connection is used.

## Current surfaces

The current grid includes the three native list slots, startup halfscreen and post-send banner. These format names were checked against the supplied slot inventory. A legacy fullscreen is marked inactive and is not shown in the normal flow. Floor ad is not introduced without confirmation. The service block for cloud files is not treated as an advertisement.

Screenshots establish the visual appearance, not an exact live ad configuration. For demonstration, the second and third slots follow messages 8 and 18; the position experiment uses 6 and 14. These indices and entry frequency are illustrative. The post-send screen is schematic because its exact visual appearance was not provided.

## Five proposed hypotheses

1. A dismissible targeted mascot in a reserved area above the bottom navigation. An offer sheet opens only on tap. A manually selected mock pet-interest segment controls eligibility. The mascot is hidden during reading, search, composition and navigation outside the inbox; another visible list ad suppresses it. Closing it suppresses it for the rest of the demo session. One contact per day/session is the proposed test rule; session reset explicitly starts a new simulated session.
2. Move the existing second and third in-feed positions without adding a fourth planned slot.
3. Add a native display at the end of a short list only when other list placements have not served. The short-list fixture simulates that eligibility condition; it excludes the mascot.
4. Remove the post-send banner. A separately marked additional contact is available on return to the inbox only when the explicit eligibility control allows it. Existing planned slots are not counted again as compensation. There is no claim this change necessarily increases revenue.
5. Apply an illustrative halfscreen frequency cap on repeat visits. Original production frequency is unknown. A control can separately demonstrate a first eligible visit or a repeat visit.

The combined view makes all hypotheses available in their appropriate contexts rather than stacking mutually exclusive ads on one screen. Use the scenario selector and **Show change**, compose and return, or simulate entering the app. **Reset demo** resets only in-memory interaction state.

Share a specific view with `?scenario=mascot&variant=after`. Scenarios: `all`, `mascot`, `native`, `short`, `send`, `cap`. Variants: `before`, `after`.

## Privacy and publication

All messages, names, email addresses and ads are fictional. Original screenshots, private account details, receipts, campaign identifiers, source spreadsheets, financial metrics and confidential project documents are deliberately excluded. No original screenshot is embedded in the repository. Targeting is simulated by a dropdown and does not analyze message content. Form submission does not send an email; advertising CTAs do not navigate to a retailer, install software or purchase anything.

Controls and data remain in the current tab. The URL stores only the generic scenario and comparison variant. GitHub may process ordinary hosting traffic independently of this prototype.
