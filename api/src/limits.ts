import { parse, defaultTreeAdapter } from 'parse5';

// 読み込むページの上限。深い入れ子や巨大なページは解析に時間がかかり、処理を占有されるため。
export const MAX_HTML_BYTES = 10 * 1024 * 1024;
export const MAX_HTML_DEPTH = 512; // Chromium の HTML パーサーの入れ子の上限と同じ

export class PageLimitError extends Error {}

/** 本文を上限まで読む。超えたら読み込みを止めて例外にする */
export const readHtmlWithLimit = async (response: Response): Promise<string> => {
  if (!response.body) return response.text();

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > MAX_HTML_BYTES) {
      await reader.cancel();
      throw new PageLimitError('ページが大きすぎます (上限 10MB)');
    }
    text += decoder.decode(value, { stream: true });
  }
};

/** 入れ子が上限を超えた時点で解析を打ち切って例外にする */
export const assertHtmlDepth = (html: string): void => {
  let depth = 0;
  parse(html, {
    treeAdapter: {
      ...defaultTreeAdapter,
      onItemPush() {
        depth += 1;
        if (depth > MAX_HTML_DEPTH) {
          throw new PageLimitError(`HTML の入れ子が深すぎます (上限 ${MAX_HTML_DEPTH})`);
        }
      },
      onItemPop() {
        depth -= 1;
      },
    },
  });
};
