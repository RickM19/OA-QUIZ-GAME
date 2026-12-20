import type { QuestionCodeBlock, QuestionDiary } from "../../types/quiz";

interface QuestionContextProps {
  diary: QuestionDiary;
  conceptTitle: string;
  context: string;
  promptIntro?: string;
  codeBlock?: QuestionCodeBlock;
}

export default function QuestionContext({
  diary,
  conceptTitle,
  context,
  promptIntro,
  codeBlock,
}: QuestionContextProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="bg-lavender flex flex-col gap-4 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-1.5">
          <p className="font-reference text-primary-violet text-xs font-bold tracking-wide sm:text-sm">
            Diário do LAB · {diary.title}
          </p>

          <p className="font-reference text-deep-purple/90 text-sm leading-relaxed">
            {diary.text}
          </p>
        </div>

        <hr className="border-primary-violet/15" />

        <div className="flex flex-col gap-1.5">
          <p className="font-reference text-primary-violet text-xs font-bold tracking-wide sm:text-sm">
            {conceptTitle}
          </p>

          <p className="font-reference text-deep-purple/90 text-sm leading-relaxed">
            {context}
          </p>
        </div>
      </div>

      {(promptIntro || codeBlock) && (
        <div className="flex flex-col gap-2.5">
          {promptIntro && (
            <p className="font-reference text-deep-purple text-sm leading-relaxed font-medium">
              {promptIntro}
            </p>
          )}

          {codeBlock && (
            <div className="bg-deep-purple overflow-hidden rounded-xl text-white">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
                <span className="font-reference text-mission-yellow text-xs font-bold tracking-wider">
                  &gt;_ {codeBlock.label}
                </span>
              </div>

              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-white/95 sm:text-sm">
                <code>{codeBlock.content}</code>
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
