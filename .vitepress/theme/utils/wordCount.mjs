/**
 * 统计文章字数：CJK 字符按字计，英文/数字按空白分词计。
 * 统计前移除代码块、行内代码、图片和 markdown 链接语法，与 XiaoYuanBlog 的算法一致。
 */
export const countWords = (markdown) => {
  const text = String(markdown || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_~|-]/g, " ");
  const cjk = (text.match(/[㐀-鿿豈-﫿぀-ヿ가-힯]/g) || []).length;
  const latin = (text.replace(/[㐀-鿿豈-﫿぀-ヿ가-힯]/g, " ").match(/[A-Za-z0-9]+/g) || [])
    .length;
  const words = cjk + latin;
  return { words, minutes: Math.max(1, Math.round(words / 300)) };
};
