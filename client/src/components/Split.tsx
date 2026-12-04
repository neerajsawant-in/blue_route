import { Children, cloneElement, isValidElement, type CSSProperties, type ElementType, type ReactElement, type ReactNode } from 'react';

type WithChildren = { children?: ReactNode };

/** Turns text into word spans, keeping inline elements (accent spans, <br>). */
function splitNode(node: ReactNode, masked: boolean): ReactNode {
  if (typeof node === 'string') {
    return node.split(/(\s+)/).map((part, i) => {
      if (!part) return null;
      if (/^\s+$/.test(part)) return ' ';
      const word = <span className="w">{part}</span>;
      return masked ? <span key={i} className="line-mask">{word}</span> : <span key={i} className="w">{part}</span>;
    });
  }
  if (Array.isArray(node)) return Children.map(node, (n) => splitNode(n, masked));
  if (isValidElement<WithChildren>(node) && node.type !== 'br') {
    const el = node as ReactElement<WithChildren>;
    return cloneElement(el, undefined, splitNode(el.props.children, masked));
  }
  return node;
}

interface SplitProps {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** `reveal` slides masked words up; `scrub` colours words as you scroll. */
  mode?: 'reveal' | 'scrub';
  children: ReactNode;
}

/** Heading whose words animate in (see animations/reveals.ts). */
export function Split({ as: Tag = 'h2', className, style, mode = 'reveal', children }: SplitProps) {
  const attrs = mode === 'reveal' ? { 'data-split': '' } : { 'data-scrub-words': '' };
  return (
    <Tag className={className} style={style} {...attrs}>
      {splitNode(children, mode === 'reveal')}
    </Tag>
  );
}
