# Debug Console

!!!warning
**CommandPost v2** is no longer actively maintained or supported.

We suggest updating to [CommandPost v3](/commandpost-v3/introduction/).

Thanks for a decade of support and adventures! 🥳
!!!

---

Because CommandPost is powered by a huge collection of Lua scripts, the Debug Console is one of the most important places in CommandPost to track down bugs and issues.

You can access the Debug Console via the "Help & Support > CommandPost" section of the menubar:

![](/static/open-error-log.png)

There is also an option to "Open Debug Console on Dock Icon Click", which is 'on' by default:

![](/static/general-preferences.png){loading="lazy"}

Similar to `Console.app` in macOS, the Debug Console basically displays all of CommandPost's log files for the current session:

![](/static/error-log.png){loading="lazy"}

In the menu bar, you can:

- Force CommandPost to reload it's Lua scripts
- Clear the Debug Console
- Toggle whether or not the Debug Console should always be on top of other macOS windows
- Automatically reload CommandPost when a Lua file is modified externally (i.e. if you modify a file in a text editor with CommandPost running)
- Open the Toolbox panel
- Open the Control Surfaces panel
- Open the Preferences panel
- Submit Feedback to the CommandPost Developers

The text box at the bottom of the Debug Console allows you to execute Lua Commands directly. This is really useful when developing CommandPost plugins. For example:

![](/static/error-log-code.png){loading="lazy"}

You can learn more about developing for CommandPost in the [Developers](/commandpost-v2/developer/introduction/) section of this site.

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
