import type { ReactNode } from "react";

type Props = {
  index: string;
  title: string;
  children: ReactNode;
  tech: string[];
  demo?: string;
};

export default function FolderCard({ index, title, children, tech, demo }: Props) {
  return (
    <article className="folder">
      <div className="folder-tab">{index}</div>
      <div className="folder-body">
        <div className="folder-head">
          <h3 className="folder-title">{title}</h3>
          {demo && (
            <a className="folder-link" href={demo} target="_blank" rel="noreferrer">
              Live <span aria-hidden="true">&#8599;</span>
            </a>
          )}
        </div>
        <p className="folder-text">{children}</p>
        <p className="folder-tech">{tech.join(" / ")}</p>
      </div>
    </article>
  );
}
