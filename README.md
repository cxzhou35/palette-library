# Palette Library

Color palettes I’ve picked up along the way 🎨

[Open the live library](https://zicx.top/palette-library) · [GitHub Pages mirror](https://cxzhou35.github.io/palette-library/) · [Collection skill](.agents/skills/collect-palette/SKILL.md)

I keep this collection to learn how colors work together and to share what I find.

## Collect with Codex

Open this repository in Codex and send a public URL, screenshot, or image with a request to collect its palette. Codex can select [`collect-palette`](.agents/skills/collect-palette/) automatically. To invoke it explicitly, try the following.

> $collect-palette Add the colors from this image to my library.

The skill checks the reference, skips exact duplicates and designs a matching SVG illustration for each new palette. Variants share the illustration and render it in their own colors. With write access it pushes the changes to `main` and verifies both published sites. An analysis-only request keeps the repository unchanged.

For use outside this checkout, install the [skill folder](.agents/skills/collect-palette/) under `~/.agents/skills/collect-palette/` and start a new Codex session. The optional image sampler uses Pillow. Keep private source material out of the public library.

## Catppuccin

### Frappé

![Frappé](swatches/soft-pastels-frappe.svg)

Pair Text with the muted blue-gray Base. Give selected rows a Surface 2 fill and use Lavender for focus.

[JSON](palettes/catppuccin/frappe.json) · [CSS](css/soft-pastels-frappe.css) · [SVG](swatches/soft-pastels-frappe.svg) · From [Catppuccin Frappé](https://catppuccin.com/palette/)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Base | `#303446` | Editor background |
| Text | `#C6D0F5` | Body text |
| Mauve | `#CA9EE6` | Keywords |
| Blue | `#8CAAEE` | Links and functions |
| Teal | `#81C8BE` | Hints |
| Green | `#A6D189` | Strings and success states |
| Peach | `#EF9F76` | Numbers |
| Pink | `#F4B8E4` | Decorative details |
| Rosewater | `#F2D5CF` | Cursor |
| Flamingo | `#EEBEBE` | Secondary highlights |
| Red | `#E78284` | Errors |
| Maroon | `#EA999C` | Deleted text |
| Yellow | `#E5C890` | Warnings |
| Sky | `#99D1DB` | Informational badges |
| Sapphire | `#85C1DC` | Operators |
| Lavender | `#BABBF1` | Active borders |
| Subtext 1 | `#B5BFE2` | Secondary text |
| Subtext 0 | `#A5ADCE` | Captions |
| Overlay 2 | `#949CBB` | Inactive labels |
| Overlay 1 | `#838BA7` | Comments |
| Overlay 0 | `#737994` | Disabled controls |
| Surface 2 | `#626880` | Selection |
| Surface 1 | `#51576D` | Raised controls |
| Surface 0 | `#414559` | Cards |
| Mantle | `#292C3C` | Sidebars |
| Crust | `#232634` | Outer frame |

</details>

### Latte

![Latte](swatches/soft-pastels-latte.svg)

Set Text on Base for a light canvas. Use Blue for links and Mauve for keywords.

[JSON](palettes/catppuccin/latte.json) · [CSS](css/soft-pastels-latte.css) · [SVG](swatches/soft-pastels-latte.svg) · From [Catppuccin Latte](https://catppuccin.com/palette/)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Base | `#EFF1F5` | Editor background |
| Text | `#4C4F69` | Body text |
| Mauve | `#8839EF` | Keywords |
| Blue | `#1E66F5` | Links and functions |
| Teal | `#179299` | Hints |
| Green | `#40A02B` | Strings and success states |
| Peach | `#FE640B` | Numbers |
| Pink | `#EA76CB` | Decorative details |
| Rosewater | `#DC8A78` | Cursor |
| Flamingo | `#DD7878` | Secondary highlights |
| Red | `#D20F39` | Errors |
| Maroon | `#E64553` | Deleted text |
| Yellow | `#DF8E1D` | Warnings |
| Sky | `#04A5E5` | Informational badges |
| Sapphire | `#209FB5` | Operators |
| Lavender | `#7287FD` | Active borders |
| Subtext 1 | `#5C5F77` | Secondary text |
| Subtext 0 | `#6C6F85` | Captions |
| Overlay 2 | `#7C7F93` | Inactive labels |
| Overlay 1 | `#8C8FA1` | Comments |
| Overlay 0 | `#9CA0B0` | Disabled controls |
| Surface 2 | `#ACB0BE` | Selection |
| Surface 1 | `#BCC0CC` | Raised controls |
| Surface 0 | `#CCD0DA` | Cards |
| Mantle | `#E6E9EF` | Sidebars |
| Crust | `#DCE0E8` | Outer frame |

</details>

### Macchiato

![Macchiato](swatches/soft-pastels-macchiato.svg)

Use Mantle for the sidebar and Base for the editor. Keep Peach for numbers and Green for strings.

[JSON](palettes/catppuccin/macchiato.json) · [CSS](css/soft-pastels-macchiato.css) · [SVG](swatches/soft-pastels-macchiato.svg) · From [Catppuccin Macchiato](https://catppuccin.com/palette/)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Base | `#24273A` | Editor background |
| Text | `#CAD3F5` | Body text |
| Mauve | `#C6A0F6` | Keywords |
| Blue | `#8AADF4` | Links and functions |
| Teal | `#8BD5CA` | Hints |
| Green | `#A6DA95` | Strings and success states |
| Peach | `#F5A97F` | Numbers |
| Pink | `#F5BDE6` | Decorative details |
| Rosewater | `#F4DBD6` | Cursor |
| Flamingo | `#F0C6C6` | Secondary highlights |
| Red | `#ED8796` | Errors |
| Maroon | `#EE99A0` | Deleted text |
| Yellow | `#EED49F` | Warnings |
| Sky | `#91D7E3` | Informational badges |
| Sapphire | `#7DC4E4` | Operators |
| Lavender | `#B7BDF8` | Active borders |
| Subtext 1 | `#B8C0E0` | Secondary text |
| Subtext 0 | `#A5ADCB` | Captions |
| Overlay 2 | `#939AB7` | Inactive labels |
| Overlay 1 | `#8087A2` | Comments |
| Overlay 0 | `#6E738D` | Disabled controls |
| Surface 2 | `#5B6078` | Selection |
| Surface 1 | `#494D64` | Raised controls |
| Surface 0 | `#363A4F` | Cards |
| Mantle | `#1E2030` | Sidebars |
| Crust | `#181926` | Outer frame |

</details>

### Mocha

![Mocha](swatches/soft-pastels-mocha.svg)

Frame the dark Base with Crust. Use Rosewater for the cursor and Blue for functions.

[JSON](palettes/catppuccin/mocha.json) · [CSS](css/soft-pastels-mocha.css) · [SVG](swatches/soft-pastels-mocha.svg) · From [Catppuccin Mocha](https://catppuccin.com/palette/)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Base | `#1E1E2E` | Editor background |
| Text | `#CDD6F4` | Body text |
| Mauve | `#CBA6F7` | Keywords |
| Blue | `#89B4FA` | Links and functions |
| Teal | `#94E2D5` | Hints |
| Green | `#A6E3A1` | Strings and success states |
| Peach | `#FAB387` | Numbers |
| Pink | `#F5C2E7` | Decorative details |
| Rosewater | `#F5E0DC` | Cursor |
| Flamingo | `#F2CDCD` | Secondary highlights |
| Red | `#F38BA8` | Errors |
| Maroon | `#EBA0AC` | Deleted text |
| Yellow | `#F9E2AF` | Warnings |
| Sky | `#89DCEB` | Informational badges |
| Sapphire | `#74C7EC` | Operators |
| Lavender | `#B4BEFE` | Active borders |
| Subtext 1 | `#BAC2DE` | Secondary text |
| Subtext 0 | `#A6ADC8` | Captions |
| Overlay 2 | `#9399B2` | Inactive labels |
| Overlay 1 | `#7F849C` | Comments |
| Overlay 0 | `#6C7086` | Disabled controls |
| Surface 2 | `#585B70` | Selection |
| Surface 1 | `#45475A` | Raised controls |
| Surface 0 | `#313244` | Cards |
| Mantle | `#181825` | Sidebars |
| Crust | `#11111B` | Outer frame |

</details>

## Everforest

### Dark Hard

![Dark Hard](swatches/woodland-green-dark-hard.svg)

Use the high-contrast canvas for dense code. Mark functions in Green and strings in Aqua.

[JSON](palettes/everforest/dark-hard.json) · [CSS](css/woodland-green-dark-hard.css) · [SVG](swatches/woodland-green-dark-hard.svg) · From [Everforest Dark Hard](https://github.com/sainnhe/everforest/blob/master/autoload/everforest.vim)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Background | `#272E33` | Editor background |
| Foreground | `#D3C6AA` | Body text / Neutral status |
| Green | `#A7C080` | Functions / Normal status |
| Aqua | `#83C092` | Strings |
| Blue | `#7FBBB3` | Links |
| Purple | `#D699B6` | Numbers |
| Orange | `#E69875` | Operators |
| Red | `#E67E80` | Errors / Alert status |
| BG Dim | `#1E2326` | Dimmed panels |
| BG1 | `#2E383C` | Active line |
| BG2 | `#374145` | Selected menu item |
| BG3 | `#414B50` | Raised controls |
| BG4 | `#495156` | Dividers |
| BG5 | `#4F5B58` | Inactive boundaries |
| BG Visual | `#4C3743` | Visual selection |
| BG Red | `#493B40` | Error background |
| BG Yellow | `#45443C` | Warning background |
| BG Green | `#3C4841` | Added lines |
| BG Blue | `#384B55` | Information background |
| BG Purple | `#463F48` | Hint background |
| Yellow | `#DBBC7F` | Types |
| Grey0 | `#7A8478` | Line numbers |
| Grey1 | `#859289` | Comments |
| Grey2 | `#9DA9A0` | Secondary labels |

</details>

### Dark Medium

![Dark Medium](swatches/woodland-green-dark-medium.svg)

Keep long passages in Foreground. Use Green for functions and Blue for links.

[JSON](palettes/everforest/dark-medium.json) · [CSS](css/woodland-green-dark-medium.css) · [SVG](swatches/woodland-green-dark-medium.svg) · From [Everforest Dark Medium](https://github.com/sainnhe/everforest/blob/master/autoload/everforest.vim)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Background | `#2D353B` | Editor background |
| Foreground | `#D3C6AA` | Body text / Neutral status |
| Green | `#A7C080` | Functions / Normal status |
| Aqua | `#83C092` | Strings |
| Blue | `#7FBBB3` | Links |
| Purple | `#D699B6` | Numbers |
| Orange | `#E69875` | Operators |
| Red | `#E67E80` | Errors / Alert status |
| BG Dim | `#232A2E` | Dimmed panels |
| BG1 | `#343F44` | Active line |
| BG2 | `#3D484D` | Selected menu item |
| BG3 | `#475258` | Raised controls |
| BG4 | `#4F585E` | Dividers |
| BG5 | `#56635F` | Inactive boundaries |
| BG Visual | `#543A48` | Visual selection |
| BG Red | `#514045` | Error background |
| BG Yellow | `#4D4C43` | Warning background |
| BG Green | `#425047` | Added lines |
| BG Blue | `#3A515D` | Information background |
| BG Purple | `#4A444E` | Hint background |
| Yellow | `#DBBC7F` | Types |
| Grey0 | `#7A8478` | Line numbers |
| Grey1 | `#859289` | Comments |
| Grey2 | `#9DA9A0` | Secondary labels |

</details>

### Dark Soft

![Dark Soft](swatches/woodland-green-dark-soft.svg)

Separate the active line from the softer canvas with BG1. Use Yellow for types and Purple for numbers.

[JSON](palettes/everforest/dark-soft.json) · [CSS](css/woodland-green-dark-soft.css) · [SVG](swatches/woodland-green-dark-soft.svg) · From [Everforest Dark Soft](https://github.com/sainnhe/everforest/blob/master/autoload/everforest.vim)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Background | `#333C43` | Editor background |
| Foreground | `#D3C6AA` | Body text / Neutral status |
| Green | `#A7C080` | Functions / Normal status |
| Aqua | `#83C092` | Strings |
| Blue | `#7FBBB3` | Links |
| Purple | `#D699B6` | Numbers |
| Orange | `#E69875` | Operators |
| Red | `#E67E80` | Errors / Alert status |
| BG Dim | `#293136` | Dimmed panels |
| BG1 | `#3A464C` | Active line |
| BG2 | `#434F55` | Selected menu item |
| BG3 | `#4D5960` | Raised controls |
| BG4 | `#555F66` | Dividers |
| BG5 | `#5D6B66` | Inactive boundaries |
| BG Visual | `#5C3F4F` | Visual selection |
| BG Red | `#59464C` | Error background |
| BG Yellow | `#55544A` | Warning background |
| BG Green | `#48584E` | Added lines |
| BG Blue | `#3F5865` | Information background |
| BG Purple | `#4E4953` | Hint background |
| Yellow | `#DBBC7F` | Types |
| Grey0 | `#7A8478` | Line numbers |
| Grey1 | `#859289` | Comments |
| Grey2 | `#9DA9A0` | Secondary labels |

</details>

### Light Hard

![Light Hard](swatches/woodland-green-light-hard.svg)

Use the high-contrast canvas for dense code. Mark functions in Green and strings in Aqua.

[JSON](palettes/everforest/light-hard.json) · [CSS](css/woodland-green-light-hard.css) · [SVG](swatches/woodland-green-light-hard.svg) · From [Everforest Light Hard](https://github.com/sainnhe/everforest/blob/master/autoload/everforest.vim)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Background | `#FFFBEF` | Editor background |
| Foreground | `#5C6A72` | Body text |
| Green | `#8DA101` | Functions |
| Aqua | `#35A77C` | Strings |
| Blue | `#3A94C5` | Links |
| Purple | `#DF69BA` | Numbers |
| Orange | `#F57D26` | Operators |
| Red | `#F85552` | Errors |
| BG Dim | `#F2EFDF` | Dimmed panels / Selected menu item |
| BG1 | `#F8F5E4` | Active line |
| BG3 | `#EDEADA` | Raised controls |
| BG4 | `#E8E5D5` | Dividers |
| BG5 | `#BEC5B2` | Inactive boundaries |
| BG Visual | `#F0F2D4` | Visual selection |
| BG Red | `#FFE7DE` | Error background |
| BG Yellow | `#FEF2D5` | Warning background |
| BG Green | `#F3F5D9` | Added lines |
| BG Blue | `#ECF5ED` | Information background |
| BG Purple | `#FCECED` | Hint background |
| Yellow | `#DFA000` | Types |
| Grey0 | `#A6B0A0` | Line numbers |
| Grey1 | `#939F91` | Comments |
| Grey2 | `#829181` | Secondary labels |
| Status 1 | `#93B259` | Normal status |
| Status 2 | `#708089` | Neutral status |
| Status 3 | `#E66868` | Alert status |

</details>

### Light Medium

![Light Medium](swatches/woodland-green-light-medium.svg)

Keep long passages in Foreground. Use Green for functions and Blue for links.

[JSON](palettes/everforest/light-medium.json) · [CSS](css/woodland-green-light-medium.css) · [SVG](swatches/woodland-green-light-medium.svg) · From [Everforest Light Medium](https://github.com/sainnhe/everforest/blob/master/autoload/everforest.vim)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Background | `#FDF6E3` | Editor background |
| Foreground | `#5C6A72` | Body text |
| Green | `#8DA101` | Functions |
| Aqua | `#35A77C` | Strings |
| Blue | `#3A94C5` | Links |
| Purple | `#DF69BA` | Numbers |
| Orange | `#F57D26` | Operators |
| Red | `#F85552` | Errors |
| BG Dim | `#EFEBD4` | Dimmed panels / Selected menu item |
| BG1 | `#F4F0D9` | Active line |
| BG3 | `#E6E2CC` | Raised controls |
| BG4 | `#E0DCC7` | Dividers |
| BG5 | `#BDC3AF` | Inactive boundaries |
| BG Visual | `#EAEDC8` | Visual selection |
| BG Red | `#FDE3DA` | Error background |
| BG Yellow | `#FAEDCD` | Warning background |
| BG Green | `#F0F1D2` | Added lines |
| BG Blue | `#E9F0E9` | Information background |
| BG Purple | `#FAE8E2` | Hint background |
| Yellow | `#DFA000` | Types |
| Grey0 | `#A6B0A0` | Line numbers |
| Grey1 | `#939F91` | Comments |
| Grey2 | `#829181` | Secondary labels |
| Status 1 | `#93B259` | Normal status |
| Status 2 | `#708089` | Neutral status |
| Status 3 | `#E66868` | Alert status |

</details>

### Light Soft

![Light Soft](swatches/woodland-green-light-soft.svg)

Separate the active line from the softer canvas with BG1. Use Yellow for types and Purple for numbers.

[JSON](palettes/everforest/light-soft.json) · [CSS](css/woodland-green-light-soft.css) · [SVG](swatches/woodland-green-light-soft.svg) · From [Everforest Light Soft](https://github.com/sainnhe/everforest/blob/master/autoload/everforest.vim)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Background | `#F3EAD3` | Editor background |
| Foreground | `#5C6A72` | Body text |
| Green | `#8DA101` | Functions |
| Aqua | `#35A77C` | Strings |
| Blue | `#3A94C5` | Links |
| Purple | `#DF69BA` | Numbers |
| Orange | `#F57D26` | Operators |
| Red | `#F85552` | Errors |
| BG Dim | `#E5DFC5` | Dimmed panels / Selected menu item |
| BG1 | `#EAE4CA` | Active line |
| BG3 | `#DDD8BE` | Raised controls |
| BG4 | `#D8D3BA` | Dividers |
| BG5 | `#B9C0AB` | Inactive boundaries |
| BG Visual | `#E1E4BD` | Visual selection |
| BG Red | `#FADBD0` | Error background |
| BG Yellow | `#F1E4C5` | Warning background |
| BG Green | `#E5E6C5` | Added lines |
| BG Blue | `#E1E7DD` | Information background |
| BG Purple | `#F1DDD4` | Hint background |
| Yellow | `#DFA000` | Types |
| Grey0 | `#A6B0A0` | Line numbers |
| Grey1 | `#939F91` | Comments |
| Grey2 | `#829181` | Secondary labels |
| Status 1 | `#93B259` | Normal status |
| Status 2 | `#708089` | Neutral status |
| Status 3 | `#E66868` | Alert status |

</details>

## Kanagawa

### Dragon

![Dragon](swatches/kanagawa-dragon.svg)

Use Dragon White on Dragon Black 3. Save Dragon Orange for constants and Dragon Pink for numbers.

[JSON](palettes/kanagawa/dragon.json) · [CSS](css/kanagawa-dragon.css) · [SVG](swatches/kanagawa-dragon.svg) · From [Kanagawa](https://github.com/rebelot/kanagawa.nvim/blob/master/lua/kanagawa/colors.lua)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Dragon Black 3 | `#181616` | Editor background |
| Dragon White | `#C5C9C5` | Body text |
| Dragon Blue 2 | `#8BA4B0` | Functions |
| Dragon Violet | `#8992A7` | Keywords |
| Dragon Aqua | `#8EA4A2` | Types |
| Dragon Green 2 | `#8A9A7B` | Strings |
| Dragon Yellow | `#C4B28A` | Identifiers |
| Dragon Pink | `#A292A3` | Numbers |
| Old White | `#C8C093` | Secondary text |
| Wave Blue 1 | `#223249` | Reversed text |
| Dragon Black 1 | `#12120F` | Dimmed background |
| Dragon Black 4 | `#282727` | Line number background |
| Dragon Black 0 | `#0D0C0C` | Floating panels |
| Dragon Black 2 | `#1D1C19` | Inset panels |
| Dragon Black 5 | `#393836` | Current line |
| Dragon Gray 3 | `#7A8382` | Special keys |
| Dragon Black 6 | `#625E5A` | Whitespace |
| Wave Blue 2 | `#2D4F67` | Search results |
| Fuji White | `#DCD7BA` | Menu text |
| Sumi Ink 6 | `#54546D` | Floating window borders |
| Dragon Orange | `#B6927B` | Constants |
| Dragon Gray | `#A6A69C` | Parameters |
| Dragon Red | `#C4746E` | Operators |
| Katana Gray | `#717C7C` | Deprecated code |
| Dragon Gray 2 | `#9E9B93` | Punctuation |
| Dragon Ash | `#737C73` | Comments |
| Dragon Teal | `#949FB5` | Special characters |
| Samurai Red | `#E82424` | Errors |
| Spring Green | `#98BB6C` | Success messages |
| Ronin Yellow | `#FF9E3B` | Warnings |
| Dragon Blue | `#658594` | Information |
| Wave Aqua 1 | `#6A9589` | Hints |
| Winter Green | `#2B3328` | Addition background |
| Winter Red | `#43242B` | Deletion background |
| Winter Blue | `#252535` | Change background |
| Winter Yellow | `#49443C` | Changed text |
| Autumn Green | `#76946A` | Added lines |
| Autumn Red | `#C34043` | Removed lines |
| Autumn Yellow | `#DCA561` | Changed lines |
| Wave Red | `#E46876` | Terminal accent |
| Dragon Green | `#87A987` | Terminal accent |
| Carp Yellow | `#E6C384` | Terminal accent |
| Spring Blue | `#7FB4CA` | Terminal accent |
| Spring Violet 1 | `#938AA9` | Terminal accent |
| Wave Aqua 2 | `#7AA89F` | Terminal accent |
| Dragon Orange 2 | `#B98D7B` | Terminal accent |

</details>

### Lotus

![Lotus](swatches/kanagawa-lotus.svg)

Pair Lotus Ink 1 with Lotus White 3. Use Lotus Blue 4 for functions and Lotus Violet 4 for keywords.

[JSON](palettes/kanagawa/lotus.json) · [CSS](css/kanagawa-lotus.css) · [SVG](swatches/kanagawa-lotus.svg) · From [Kanagawa](https://github.com/rebelot/kanagawa.nvim/blob/master/lua/kanagawa/colors.lua)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Lotus White 3 | `#F2ECBC` | Editor background |
| Lotus Ink 1 | `#545464` | Body text |
| Lotus Blue 4 | `#4D699B` | Functions |
| Lotus Violet 4 | `#624C83` | Keywords |
| Lotus Aqua | `#597B75` | Types |
| Lotus Green | `#6F894E` | Strings |
| Lotus Yellow | `#77713F` | Identifiers |
| Lotus Pink | `#B35B79` | Numbers |
| Lotus Ink 2 | `#43436C` | Secondary text |
| Lotus Gray | `#DCD7BA` | Reversed text |
| Lotus White 1 | `#DCD5AC` | Dimmed background |
| Lotus White 4 | `#E7DBA0` | Line number background |
| Lotus White 0 | `#D5CEA3` | Floating panels |
| Lotus White 2 | `#E5DDB0` | Inset panels |
| Lotus White 5 | `#E4D794` | Current line |
| Lotus Violet 1 | `#A09CAC` | Line numbers |
| Lotus Violet 2 | `#766B90` | Special keys |
| Lotus Violet 3 | `#C9CBD1` | Selection |
| Lotus Blue 2 | `#B5CBD2` | Search results |
| Lotus Blue 1 | `#C7D7E0` | Menu background |
| Lotus Blue 3 | `#9FB5C9` | Selected menu item |
| Lotus Gray 2 | `#716E61` | Floating window borders |
| Lotus Orange | `#CC6D00` | Constants |
| Lotus Blue 5 | `#5D57A3` | Parameters |
| Lotus Yellow 2 | `#836F4A` | Operators |
| Lotus Red | `#C84053` | Preprocessor directives |
| Lotus Gray 3 | `#8A8980` | Deprecated code |
| Lotus Teal 1 | `#4E8CA2` | Punctuation |
| Lotus Teal 2 | `#6693BF` | Special characters |
| Lotus Green 2 | `#6E915F` | Added lines |
| Lotus Red 2 | `#D7474B` | Removed lines |
| Lotus Yellow 3 | `#DE9800` | Changed lines |
| Lotus Green 3 | `#B7D0AE` | Addition background |
| Lotus Red 4 | `#D9A594` | Deletion background |
| Lotus Cyan | `#D7E3D8` | Change background |
| Lotus Yellow 4 | `#F9D791` | Changed text |
| Lotus Red 3 | `#E82424` | Errors |
| Lotus Orange 2 | `#E98A00` | Warnings |
| Lotus Teal 3 | `#5A7785` | Information |
| Lotus Aqua 2 | `#5E857A` | Hints |
| Sumi Ink 3 | `#1F1F28` | Terminal accent |

</details>

### Wave

![Wave](swatches/kanagawa-wave.svg)

Set Fuji White on Sumi Ink 3. Use Crystal Blue for functions and Spring Green for strings.

[JSON](palettes/kanagawa/wave.json) · [CSS](css/kanagawa-wave.css) · [SVG](swatches/kanagawa-wave.svg) · From [Kanagawa](https://github.com/rebelot/kanagawa.nvim/blob/master/lua/kanagawa/colors.lua)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Sumi Ink 3 | `#1F1F28` | Editor background |
| Fuji White | `#DCD7BA` | Body text |
| Crystal Blue | `#7E9CD8` | Functions |
| Oni Violet | `#957FB8` | Keywords |
| Wave Aqua 2 | `#7AA89F` | Types |
| Spring Green | `#98BB6C` | Strings |
| Carp Yellow | `#E6C384` | Identifiers |
| Sakura Pink | `#D27E99` | Numbers |
| Old White | `#C8C093` | Secondary text |
| Wave Blue 1 | `#223249` | Reversed text |
| Sumi Ink 1 | `#181820` | Dimmed background |
| Sumi Ink 4 | `#2A2A37` | Line number background |
| Sumi Ink 0 | `#16161D` | Floating panels |
| Sumi Ink 2 | `#1A1A22` | Inset panels |
| Sumi Ink 5 | `#363646` | Current line |
| Spring Violet 1 | `#938AA9` | Special keys |
| Sumi Ink 6 | `#54546D` | Line numbers |
| Wave Blue 2 | `#2D4F67` | Search results |
| Surimi Orange | `#FFA066` | Constants |
| Oni Violet 2 | `#B8B4D0` | Parameters |
| Boat Yellow 2 | `#C0A36E` | Operators |
| Wave Red | `#E46876` | Preprocessor directives |
| Katana Gray | `#717C7C` | Deprecated code |
| Fuji Gray | `#727169` | Comments |
| Spring Violet 2 | `#9CABCA` | Punctuation |
| Spring Blue | `#7FB4CA` | Special characters |
| Peach Red | `#FF5D62` | Special symbols |
| Autumn Green | `#76946A` | Added lines |
| Autumn Red | `#C34043` | Removed lines |
| Autumn Yellow | `#DCA561` | Changed lines |
| Winter Green | `#2B3328` | Addition background |
| Winter Red | `#43242B` | Deletion background |
| Winter Blue | `#252535` | Change background |
| Winter Yellow | `#49443C` | Changed text |
| Samurai Red | `#E82424` | Errors |
| Ronin Yellow | `#FF9E3B` | Warnings |
| Dragon Blue | `#658594` | Information |
| Wave Aqua 1 | `#6A9589` | Hints |

</details>

## Nord

![Nord](swatches/polar-blue.svg)

Set Nord 4 on Nord 0 and use Nord 8 for links. Save the warmer Aurora accents for feedback and warnings.

[JSON](palettes/nord/nord.json) · [CSS](css/polar-blue.css) · [SVG](swatches/polar-blue.svg) · From [Nord](https://www.nordtheme.com/docs/colors-and-palettes)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Nord 0 | `#2E3440` | Polar Night · Editor background |
| Nord 1 | `#3B4252` | Polar Night · Raised panels |
| Nord 3 | `#4C566A` | Polar Night · Dividers |
| Nord 4 | `#D8DEE9` | Snow Storm · Body text |
| Nord 7 | `#8FBCBB` | Frost · Secondary accents |
| Nord 8 | `#88C0D0` | Frost · Links and focus |
| Nord 9 | `#81A1C1` | Frost · Keywords |
| Nord 10 | `#5E81AC` | Frost · Functions |
| Nord 2 | `#434C5E` | Polar Night · Selection |
| Nord 5 | `#E5E9F0` | Snow Storm · Secondary headings |
| Nord 6 | `#ECEFF4` | Snow Storm · Headings |
| Nord 11 | `#BF616A` | Aurora · Errors |
| Nord 12 | `#D08770` | Aurora · Advanced warnings |
| Nord 13 | `#EBCB8B` | Aurora · Warnings |
| Nord 14 | `#A3BE8C` | Aurora · Success states |
| Nord 15 | `#B48EAD` | Aurora · Numbers |

</details>

## SpatialPaw

![SpatialPaw](swatches/ice-blue.svg)

Use Mist for selected rows and Lake for links. Set body text in blue-gray and headings in Ink. Reserve Terracotta for errors and declining metrics.

[JSON](palettes/spatialpaw/spatialpaw.json) · [CSS](css/ice-blue.css) · [SVG](swatches/ice-blue.svg) · From [SpatialPaw](https://cvlab-kaist.github.io/SpatialPaw/)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Snow | `#F4F8FC` | Page background without a photo |
| Mist | `#DCEAF6` | Selected rows and highlights |
| Sky | `#8EBADE` | Wordmark and decorative accents |
| Lake | `#3F6FA6` | Links and key chart series |
| Deep Blue | `#2B5383` | Hover states and key figures |
| Slate | `#64748A` | Captions and secondary text |
| Blue Gray | `#4A5868` | Body copy and descriptions |
| Ink | `#1D2733` | Headings and key text |
| Terracotta | `#B04A3C` | Errors and declines |
| Frost | `#A9C6E3` | Comparison series |
| Steel | `#8A97A8` | Baseline series |
| Glacier | `#D3DFEB` | Borders |
| Cool White | `rgba(250, 252, 254, 0.8)` | Panels |
| Snow | `rgba(244, 248, 252, 0.72)` | Sidebar |

</details>

## Tokyo Night

### Day

![Day](swatches/tokyo-night-day.svg)

Pair the light canvas with deep blue text. Use green for strings and magenta for keywords.

[JSON](palettes/tokyo-night/day.json) · [CSS](css/tokyo-night-day.css) · [SVG](swatches/tokyo-night-day.svg) · From [Tokyo Night](https://github.com/folke/tokyonight.nvim/blob/main/extras/lua/tokyonight_day.lua)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Background | `#E1E2E7` | Editor background |
| Foreground | `#3760BF` | Body text |
| Blue | `#2E7DE9` | Functions and links |
| Cyan | `#007197` | Operators |
| Magenta | `#9854F1` | Keywords |
| Green | `#587539` | Strings |
| Orange | `#B15C00` | Numbers |
| Red | `#F52A65` | Deleted text |
| Dark panel | `#D0D5E3` | Sidebars and popups |
| Inset | `#C1C9DF` | Inset panels |
| Highlight | `#C4C8DA` | Current line |
| Blue 0 | `#7890DD` | Search results |
| Blue 1 | `#188092` | Active borders |
| Blue 2 | `#07879D` | Information |
| Blue 5 | `#006A83` | Punctuation |
| Blue 6 | `#2E5857` | Secondary highlights |
| Blue 7 | `#92A6D5` | Changed text |
| Comment | `#848CB5` | Comments |
| Dark 3 | `#8990B3` | Ignored files |
| Dark 5 | `#68709A` | Secondary labels |
| Dim text | `#6172B0` | Sidebar text |
| Gutter | `#A8AECB` | Line numbers |
| Green 1 | `#387068` | Success messages |
| Green 2 | `#38919F` | Added text |
| Magenta 2 | `#D20065` | High-priority accents |
| Purple | `#7847BD` | Secondary syntax |
| Red 1 | `#C64343` | Errors |
| Teal | `#118C74` | Hints |
| Terminal Black | `#A1A6C5` | Bright black in terminals |
| Yellow | `#8C6C3E` | Warnings |
| Git Add | `#4197A4` | Added lines |
| Git Change | `#506D9C` | Changed lines |
| Git Delete | `#C47981` | Removed lines |
| Selection | `#B7C1E3` | Selection |
| Border | `#B4B5B9` | Window borders |
| Border Highlight | `#4094A3` | Focused window borders |
| Diff Add | `#B7CED5` | Addition background |
| Diff Change | `#D5D9E4` | Change background |
| Diff Delete | `#DABABE` | Deletion background |

</details>

### Moon

![Moon](swatches/tokyo-night-moon.svg)

Use blue for links and pale green for strings. Keep the vivid pink accent for the active item.

[JSON](palettes/tokyo-night/moon.json) · [CSS](css/tokyo-night-moon.css) · [SVG](swatches/tokyo-night-moon.svg) · From [Tokyo Night](https://github.com/folke/tokyonight.nvim/blob/main/extras/lua/tokyonight_moon.lua)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Background | `#222436` | Editor background |
| Foreground | `#C8D3F5` | Body text |
| Blue | `#82AAFF` | Functions and links |
| Cyan | `#86E1FC` | Operators |
| Magenta | `#C099FF` | Keywords |
| Green | `#C3E88D` | Strings |
| Orange | `#FF966C` | Numbers |
| Red | `#FF757F` | Deleted text |
| Dark panel | `#1E2030` | Sidebars and popups |
| Inset | `#191B29` | Inset panels |
| Highlight | `#2F334D` | Current line |
| Blue 0 | `#3E68D7` | Search results |
| Blue 1 | `#65BCFF` | Active borders |
| Blue 2 | `#0DB9D7` | Information |
| Blue 5 | `#89DDFF` | Punctuation |
| Blue 6 | `#B4F9F8` | Secondary highlights |
| Blue 7 | `#394B70` | Changed text |
| Comment | `#636DA6` | Comments |
| Dark 3 | `#545C7E` | Ignored files |
| Dark 5 | `#737AA2` | Secondary labels |
| Dim text | `#828BB8` | Sidebar text |
| Gutter | `#3B4261` | Line numbers |
| Green 1 | `#4FD6BE` | Success messages |
| Green 2 | `#41A6B5` | Added text |
| Magenta 2 | `#FF007C` | High-priority accents |
| Purple | `#FCA7EA` | Secondary syntax |
| Red 1 | `#C53B53` | Errors |
| Terminal Black | `#444A73` | Bright black in terminals |
| Yellow | `#FFC777` | Warnings |
| Git Add | `#B8DB87` | Added lines |
| Git Change | `#7CA1F2` | Changed lines |
| Git Delete | `#E26A75` | Removed lines |
| Selection | `#2D3F76` | Selection |
| Border | `#1B1D2B` | Window borders |
| Border Highlight | `#589ED7` | Focused window borders |
| Diff Add | `#2A4556` | Addition background |
| Diff Change | `#252A3F` | Change background |
| Diff Delete | `#4B2A3D` | Deletion background |

</details>

### Night

![Night](swatches/tokyo-night-night.svg)

Use the dark navy background for code. Keep functions blue and reserve orange for numbers.

[JSON](palettes/tokyo-night/night.json) · [CSS](css/tokyo-night-night.css) · [SVG](swatches/tokyo-night-night.svg) · From [Tokyo Night](https://github.com/folke/tokyonight.nvim/blob/main/extras/lua/tokyonight_night.lua)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Background | `#1A1B26` | Editor background |
| Foreground | `#C0CAF5` | Body text |
| Blue | `#7AA2F7` | Functions and links |
| Cyan | `#7DCFFF` | Operators |
| Magenta | `#BB9AF7` | Keywords |
| Green | `#9ECE6A` | Strings |
| Orange | `#FF9E64` | Numbers |
| Red | `#F7768E` | Deleted text |
| Dark panel | `#16161E` | Sidebars and popups |
| Inset | `#0C0E14` | Inset panels |
| Highlight | `#292E42` | Current line |
| Blue 0 | `#3D59A1` | Search results |
| Blue 1 | `#2AC3DE` | Active borders |
| Blue 2 | `#0DB9D7` | Information |
| Blue 5 | `#89DDFF` | Punctuation |
| Blue 6 | `#B4F9F8` | Secondary highlights |
| Blue 7 | `#394B70` | Changed text |
| Comment | `#565F89` | Comments |
| Dark 3 | `#545C7E` | Ignored files |
| Dark 5 | `#737AA2` | Secondary labels |
| Dim text | `#A9B1D6` | Sidebar text |
| Gutter | `#3B4261` | Line numbers |
| Green 1 | `#73DACA` | Success messages |
| Green 2 | `#41A6B5` | Added text |
| Magenta 2 | `#FF007C` | High-priority accents |
| Purple | `#9D7CD8` | Secondary syntax |
| Red 1 | `#DB4B4B` | Errors |
| Teal | `#1ABC9C` | Hints |
| Terminal Black | `#414868` | Bright black in terminals |
| Yellow | `#E0AF68` | Warnings |
| Git Add | `#449DAB` | Added lines |
| Git Change | `#6183BB` | Changed lines |
| Git Delete | `#914C54` | Removed lines |
| Selection | `#283457` | Selection |
| Border | `#15161E` | Window borders |
| Border Highlight | `#27A1B9` | Focused window borders |
| Diff Add | `#243E4A` | Addition background |
| Diff Change | `#1F2231` | Change background |
| Diff Delete | `#4A272F` | Deletion background |

</details>

### Storm

![Storm](swatches/tokyo-night-storm.svg)

Set the editor on slate blue and use the deeper sidebar shade to separate navigation.

[JSON](palettes/tokyo-night/storm.json) · [CSS](css/tokyo-night-storm.css) · [SVG](swatches/tokyo-night-storm.svg) · From [Tokyo Night](https://github.com/folke/tokyonight.nvim/blob/main/extras/lua/tokyonight_storm.lua)

<details>
<summary>Color values and uses</summary>

| Color | Value | Use |
| --- | --- | --- |
| Background | `#24283B` | Editor background |
| Foreground | `#C0CAF5` | Body text |
| Blue | `#7AA2F7` | Functions and links |
| Cyan | `#7DCFFF` | Operators |
| Magenta | `#BB9AF7` | Keywords |
| Green | `#9ECE6A` | Strings |
| Orange | `#FF9E64` | Numbers |
| Red | `#F7768E` | Deleted text |
| Dark panel | `#1F2335` | Sidebars and popups |
| Inset | `#1B1E2D` | Inset panels |
| Highlight | `#292E42` | Current line |
| Blue 0 | `#3D59A1` | Search results |
| Blue 1 | `#2AC3DE` | Active borders |
| Blue 2 | `#0DB9D7` | Information |
| Blue 5 | `#89DDFF` | Punctuation |
| Blue 6 | `#B4F9F8` | Secondary highlights |
| Blue 7 | `#394B70` | Changed text |
| Comment | `#565F89` | Comments |
| Dark 3 | `#545C7E` | Ignored files |
| Dark 5 | `#737AA2` | Secondary labels |
| Dim text | `#A9B1D6` | Sidebar text |
| Gutter | `#3B4261` | Line numbers |
| Green 1 | `#73DACA` | Success messages |
| Green 2 | `#41A6B5` | Added text |
| Magenta 2 | `#FF007C` | High-priority accents |
| Purple | `#9D7CD8` | Secondary syntax |
| Red 1 | `#DB4B4B` | Errors |
| Teal | `#1ABC9C` | Hints |
| Terminal Black | `#414868` | Bright black in terminals |
| Yellow | `#E0AF68` | Warnings |
| Git Add | `#449DAB` | Added lines |
| Git Change | `#6183BB` | Changed lines |
| Git Delete | `#914C54` | Removed lines |
| Selection | `#2E3C64` | Selection |
| Border | `#1D202F` | Window borders |
| Border Highlight | `#29A4BD` | Focused window borders |
| Diff Add | `#2B485A` | Addition background |
| Diff Change | `#272D43` | Change background |
| Diff Delete | `#52313F` | Deletion background |

</details>

## Explore the library

Open [Palette Library on GitHub Pages](https://cxzhou35.github.io/palette-library/) or download [index.html](index.html) and open it in a browser. Choose a swatch under Text or Background, or drag a color onto either control. Click a color in the library to copy it. The offline view also supports search and JSON export. Saving in the browser downloads a copy. To update GitHub, commit the palette data and generated files.

GitHub Pages serves `main` → `/docs`. The page includes the palette values, previews and sources. Only place material intended for public viewing in the published page.

The 拾色 wordmark uses two glyphs from [Zhi Mang Xing](https://github.com/google/fonts/tree/main/ofl/zhimangxing) under the [SIL Open Font License](src/fonts/OFL.txt). The English interface uses [Nunito](https://github.com/google/fonts/tree/main/ofl/nunito) under the [SIL Open Font License](src/fonts/nunito-OFL.txt).

## Tech stack

| Layer | Tools | Purpose |
| --- | --- | --- |
| Interface | React 19 and TypeScript | Browse palettes, import palettes, copy colors and preview color combinations. |
| Styles and icons | Tailwind CSS 4, CSS and Lucide React | Keep the layout responsive and controls accessible by keyboard. |
| Animation | [Motion for React](https://motion.dev/docs/react) (formerly Framer Motion) | Animate the cat collecting colors, palette changes, swatch presses and copy feedback. Respect reduced motion settings. |
| Build | Vite 8 and vite-plugin-singlefile | Bundle scripts, styles and both fonts for offline use. |
| Data | JSON and Python 3 | Validate palettes and generate HTML, CSS variables, SVG swatches and this README. |
| Hosting | Vercel and GitHub Pages | Publish the same static files from `docs/` on `main`. |

### Development

Use Node.js 22.13 or newer and Python 3. Run `npm ci` after cloning.

- `npm run dev` starts the Vite development server. The offline download uses the last production build.
- `npm test` checks grouping, imports, luminance and CSS export.
- `npm run build` type-checks the app and regenerates the library with `build.py`.
- `npm run check` checks types and compares generated files with the working tree.
- `npm run preview` serves the built site locally.

Edit the components in `src/`, the palettes in `palettes/` and the README text in `build.py`. Commit the generated files with each change. The root `index.html` and `docs/index.html` are identical.

### Deployment

The standalone Vercel project `palette-library` publishes `docs/` from GitHub. A project route on the homepage rewrites `/palette-library` and `/palette-library/` on `zicx.top` to [the Vercel production alias](https://palette-library-eta.vercel.app/). The homepage and the library deploy independently.

## Add a palette manually

1. Start with [Nord](palettes/nord/nord.json) or [Catppuccin Latte](palettes/catppuccin/latte.json). Use the palette’s own name and English descriptions.
2. Store each palette in `palettes/<name>/<name>.json`. For a named variant, set `subtitle` and use `palettes/<name>/<variant>.json`. Use lowercase ASCII paths with hyphens.
3. Keep each `id` unique and stable for CSS variables and exports. Include attribution in `origin`, a public URL in `source` and searchable tags for style, lightness and source type.
4. Run `npm run build`, then `npm run check`. Commit the JSON together with the updated README, CSS, SVG, and HTML.

## License and attribution

The [MIT License](LICENSE) covers all original work in this repository. You may use, modify, and redistribute it, including commercially, under the terms of that license.

Third-party materials retain their own licenses. The [Zhi Mang Xing font](src/fonts/OFL.txt) is licensed under the SIL Open Font License. The GitHub mark comes from [Octicons](https://github.com/primer/octicons) and its MIT notice is embedded in the HTML.

If you have a concern about attribution or permission to use your work, please [open an issue](https://github.com/cxzhou35/palette-library/issues) with a link to the item and the original source so I can review it.
