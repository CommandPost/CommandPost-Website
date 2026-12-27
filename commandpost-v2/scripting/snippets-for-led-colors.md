# Snippets for LED Colors

!!!warning
**CommandPost v2** is no longer actively maintained or supported.

We suggest updating to [CommandPost v3](/commandpost-v3/introduction/).

Thanks for a decade of support and adventures! 🥳
!!!

---

The Loupedeck and Razer Preferences panels have the ability to use Lua Snippets to set what color you want an LED button to use.

The Snippet should return a [`hs.drawing.color`](../api-references/hammerspoon/hs.drawing.color/) object.

You can learn more about Lua [here](../developer/lua-overview/).

---

## Examples

### Set LED to Red

```lua
return hs.drawing.color.asRGB({hex="#FF0000"})
```

---

### Set LED to random color

```lua
local a = hs.math.randomFromRange(0, 9)
local b = hs.math.randomFromRange(0, 9)
local c = hs.math.randomFromRange(0, 9)
local d = hs.math.randomFromRange(0, 9)
local e = hs.math.randomFromRange(0, 9)
local f = hs.math.randomFromRange(0, 9)

return hs.drawing.color.asRGB({hex="#"..a..b..c..d..e..f})
```

---

<script src="https://giscus.app/client.js"
        data-repo="CommandPost/CommandPost"
        data-repo-id="MDEwOlJlcG9zaXRvcnk3NDY0NTk2NQ=="
        data-category="Website Discussion"
        data-category-id="DIC_kwDOBHMBzc4CXFFA"
        data-mapping="pathname"
        data-strict="0"
        data-reactions-enabled="1"
        data-emit-metadata="0"
        data-input-position="bottom"
        data-theme="dark"
        data-lang="en"
        crossorigin="anonymous"
        async>
</script>
