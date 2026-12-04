# Snippets for LED Status

!!!warning
**CommandPost v2** is no longer actively maintained or supported.

We suggest updating to [CommandPost v3](/commandpost-v3/introduction/).

Thanks for a decade of support and adventures! 🥳
!!!

---

The DaVinci Resolve Control Surface panel has the ability to use Lua Snippets to set whether or not an LED is active.

The Snippet should return a `true` or a `false` boolean value.

You can learn more about Lua [here](../developer/lua-overview/).

---

## Examples

### Set LED to On

```lua
return true
```

---

### Set LED to Off

```lua
return false
```