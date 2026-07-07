import type { SSRResult } from "astro";
import { renderAllHeadContent } from "astro/runtime/server/render/head.js";
import { chunkToString, createComponent, renderTemplate, unescapeHTML, renderSlotToString, spreadAttributes } from "astro/runtime/server/index.js";
import capo from "./capo/index.ts";

export const Head = createComponent({
    factory: async (result: SSRResult, props: Record<string, any>, slots: Record<string, any>) => {
        let head = '';
        head += `<head${spreadAttributes(props)} data-capo>`
        // Slot content may include script render instructions (e.g. ClientRouter).
        // String concat would drop them; chunkToString processes the full SlotString.
        head += chunkToString(result, await renderSlotToString(result, slots.default));
        head += renderAllHeadContent(result);
        head += '</head>';
        return renderTemplate`${unescapeHTML(capo(head))}`;
    }
})
