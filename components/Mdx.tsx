import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypePrettyCode from "rehype-pretty-code";
import { Figure, Gallery, Video } from "./Media";
import Diagram from "./Diagram";
import EvalExplorer from "./EvalExplorer";

export default function Mdx({ source }: { source: string }) {
  return (
    <div className="prose">
      <MDXRemote
        source={source}
        components={{ Figure, Gallery, Video, Diagram, EvalExplorer }}
        options={{
          blockJS: false, // content is our own files, and figures take numeric props
          mdxOptions: {
            remarkPlugins: [remarkGfm, remarkMath],
            rehypePlugins: [rehypeKatex, [rehypePrettyCode, { theme: "vitesse-dark", keepBackground: false }]],
          },
        }}
      />
    </div>
  );
}
