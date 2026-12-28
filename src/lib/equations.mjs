// Renders $...$ and $$...$$ in Markdown to HTML with KaTeX at build time.
import katex from 'katex';

const toHtml = (tex, displayMode) => ({
  // A mistake in an equation shows in red instead of stopping the deploy.
  raw: katex.renderToString(tex, { displayMode, throwOnError: false }),
  mdxExpressions: false,
});

export const equations = {
  name: 'equations',
  options: { position: true },
  math: (node) => toHtml(node.value, true),
  // $$...$$ typed on one line also arrives here, and is centred like the multi-line form.
  inlineMath: (node, { source }) => toHtml(node.value, source.startsWith('$$', node.position?.start.offset)),
};
