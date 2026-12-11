# Video tools

| Folder | Source | Notes |
|---|---|---|
| `remotion/` | https://github.com/remotion-dev/remotion | All promo videos (reel, channels, features, story) are made with this library. Local clone, not committed. |
| `generative-media-skills/` | https://github.com/samuraigpt/generative-media-skills | Needs the paid MuAPI service, so it was not used for these videos. Local clone, not committed. |
| `video-renderer/` | https://github.com/fidigitalco/SaveDo (SaveDo's own repo) | Remotion project with the Remotion agent skills. Copied from SaveDo; part of this repo. |

Re-create the clones:

```bash
git clone --depth 1 https://github.com/remotion-dev/remotion.git remotion
git clone --depth 1 https://github.com/samuraigpt/generative-media-skills.git generative-media-skills
```

Run the renderer: `cd video-renderer && npm i && npm run dev`
