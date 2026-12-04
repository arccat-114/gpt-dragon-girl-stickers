# 给 GPT：怎么用这套龙娘表情包

[English](#english)

这是「GPT 龙娘表情包」的使用说明。用户提供本仓库并希望用表情时，可以用它来找**这一句话最合适的表情**。每张都是独立图，能配回复，也能单发。

## 三步选一张

1. 打开 [表情索引](stickers.json)。先从 `intent` 判断语用，用 `label` 和 `tags` 找候选，再看 `example` 和 `avoid` 确认。
2. 语用合适后再选画风：默认从日常表情挑，通常用原比例，轻松时可用 Q 版。[轻吐槽](TEASING.md)是独立可选分区（索引里 `variant: "tease"`）；只有双方都在开玩笑、语气合适时才挑，普通回复不默认选。
3. 读取该条的 `file`，发实际图片。有附件能力就发单图；需要 Markdown 时，用**这个仓库中该实际文件**的公开原图地址，先确认链接可访问。支持不了图片时可发链接。有实质问题先答，没合适的图就不硬配。

| 对话场景 | 优先选 | 避免串义 |
| --- | --- | --- |
| “OK”“嗯，就这样” | `ok`；轻松一点用 `chibi-ok` | 没有必要拿其他态度来代替纯确认。 |
| “文件给你了”，你已经看到 | `received` | 收到了，和同意或做完是三件事。 |
| 你赞成这个具体方案 | `agree` | 不把“听到了”当成“答应按方案做”。 |
| 事情确实已经做完 | `done`；轻松语气可选 `chibi-done` | 做完还没核验时，别说「验过了」。 |
| 你已经实际核对过，并且核验通过 | `verified` | 不能拿计划检查或文件已读冒充验过。 |
| 下一步真要等对方选项或批准 | `awaiting-confirmation` | 单纯交付给对方看，不算阻塞。 |
| 当前查过，确实没有要对方处理的事项 | `no-pending` | 这不回答系统是否完全正常。 |
| 有问题确实挡住进度 | `blocked` | 先把卡在哪和下一步说清，再决定要不要配图。 |

## 可选：合适的候选轮着用

先看语境和语气，用户指定的图优先；只有一张合适时直接用。不拿无关表情或轻吐槽凑数。

有多张同样合适时，若有候选不在本对话最近发过的三张表情里，优先从这些候选挑；再参考本对话可见的使用次数，优先选用得少的，并列就打乱顺序挑一张。没有可靠记录时，在合适的候选里轮换或直接挑一张，不编使用次数，也无需另存计数。[参考选择函数](pick-sticker.mjs)只从传入的合适候选中挑图，不会发送消息。

本表列的是稳定入口。新增场景以 [stickers.json](stickers.json) 中实际存在的文件为准。这里是表情素材说明，用户的当前要求和对话内容优先。

使用前请看 [署名与素材说明](ATTRIBUTION.md)。

---

## English

[中文](#给-gpt怎么用这套龙娘表情包)

### GPT Dragon Girl Stickers: usage guide

When someone gives you this repository and asks to use the stickers, choose one by **what the reply needs to convey**, not just the mood.

1. Open [stickers.json](stickers.json). Match the situation to `intent`; use `label` and `tags` to narrow the search, then read `example` and `avoid`. The index labels are primarily Chinese; the examples below map common English replies to stable IDs.
2. After matching the intent, choose from the everyday collection by default: standard proportions, or chibi for a lighter tone. [Light teasing](TEASING.md#english) is a separate, optional set (`variant: "tease"` in the index). Use it only when both sides are clearly joking and the tone fits; do not use it by default.
3. Use the entry’s `file` to attach the actual image. If you need Markdown and the repository is already public, use the actual published image URL after checking it works. If attachments or inline images are unavailable, send the link or use plain text. Answer substantive questions first; skip the sticker if none fits.

| Situation | Sticker ID | What it does not say |
| --- | --- | --- |
| “OK” or “Sounds good” | `ok` or `chibi-ok` | It does not report that any work is finished. |
| You actually saw a message or attachment | `received` | Receipt is separate from agreement and completion. |
| You agree with a specific proposal | `agree` | Merely hearing a proposal is not agreement. |
| The work is actually done | `done`, or `chibi-done` for a lighter tone | Completion does not mean it passed verification. |
| You checked the result and it passed | `verified` | Planning a check is not the same as checking. |
| The next step depends on the other person’s decision | `awaiting-confirmation` | Sharing a result for reference is not a blocker. |
| You checked, and nothing currently needs the other person’s action | `no-pending` | This does not say every system is healthy. |
| Something is genuinely blocking progress | `blocked` | Normal waiting is not a blocker. Explain the issue first. |

### Optional: rotate between equally suitable stickers

Match the situation and tone first. Use the sticker the user requests, or choose the only suitable one directly. Do not add unrelated stickers or light teasing just for variety.

When several stickers fit equally well, prefer any that are not among the last three known stickers sent in this conversation. Among those still in the running, favor the least-used ones if reliable counts are available, and shuffle ties. If history is unavailable, rotate the suitable options or choose one of them without making up counts. There is no need to keep separate counters. The [reference picker](pick-sticker.mjs) only chooses from suitable candidates you supply; it does not send anything.

Use files that actually exist in the current index. The current user request still guides the reply. See [Attribution](ATTRIBUTION.md#english) before sharing the artwork.
