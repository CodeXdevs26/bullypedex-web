/**
 * Three-generation pedigree tree (Figma 44327:10054 "Signed-in Pedigree Detail"):
 * SIRE / DAM card → grandparents → great-grandparents, with bracket connectors.
 */
import type { Ancestor, Pedigree } from "@/lib/mock/registry";

const border =
  "border-4 border-[#c084fc] bg-white shadow-[0_2px_4px_rgba(0,0,0,0.05)]";

function Photo({ src, className }: { src: string; className: string }) {
  // biome-ignore lint/performance/noImgElement: small decorative thumbnails from /public
  return <img src={src} alt="" className={className} />;
}

function ParentCard({
  kind,
  ancestor,
}: {
  kind: "SIRE" | "DAM";
  ancestor: Ancestor;
}) {
  return (
    <div
      className={`relative flex w-[206px] shrink-0 flex-col items-center gap-2 rounded-[23px] px-3 pt-5 pb-3 ${border}`}
    >
      <span className="absolute -top-[18px] left-1/2 -translate-x-1/2 rounded-full bg-brand px-5 py-1 text-[17.5px] leading-[26px] font-extrabold tracking-[1.75px] text-white shadow-[0_2px_4px_rgba(0,0,0,0.1),0_2px_6px_rgba(0,0,0,0.1)]">
        {kind}
      </span>
      <Photo
        src={ancestor.photo}
        className="h-[168px] w-[166px] rounded-[25px] object-cover"
      />
      <p className="w-full truncate text-center text-[15px] leading-5 font-bold text-ink uppercase">
        {ancestor.name}
      </p>
    </div>
  );
}

function AncestorBox({
  ancestor,
  size,
}: {
  ancestor: Ancestor;
  size: "gp" | "ggp";
}) {
  const gp = size === "gp";
  return (
    <div
      className={`flex items-center ${border} ${
        gp
          ? "h-[104px] w-[326px] gap-3 rounded-[16px] p-2"
          : "h-[74px] w-[372px] gap-3 rounded-[12px] px-3 py-2"
      }`}
    >
      <Photo
        src={ancestor.photo}
        className={`${gp ? "size-20" : "size-[50px]"} shrink-0 rounded-[15px] object-cover`}
      />
      <div className="min-w-0">
        <p className="truncate text-[15px] leading-5 font-bold text-ink uppercase">
          {ancestor.name}
        </p>
        <p className="truncate text-[15px] leading-5 text-[#99a1af]">
          {ancestor.regNo}
        </p>
      </div>
    </div>
  );
}

function GrandparentRow({
  grandparent,
  parents,
}: {
  grandparent: Ancestor;
  parents: [Ancestor, Ancestor];
}) {
  return (
    <div className="flex items-center gap-4">
      <AncestorBox ancestor={grandparent} size="gp" />
      <div className="relative flex flex-col gap-3 pl-4">
        {/* bracket connector */}
        <span className="absolute top-[37px] bottom-[37px] left-[-8px] w-[23px] rounded-l-[12px] border-y-2 border-l-2 border-[#c084fc]" />
        <span className="absolute top-1/2 left-[-24px] h-0.5 w-4 bg-[#c084fc]" />
        <AncestorBox ancestor={parents[0]} size="ggp" />
        <AncestorBox ancestor={parents[1]} size="ggp" />
      </div>
    </div>
  );
}

function Branch({
  kind,
  parent,
  grandparents,
  greatGrandparents,
}: {
  kind: "SIRE" | "DAM";
  parent: Ancestor;
  grandparents: [Ancestor, Ancestor];
  greatGrandparents: [[Ancestor, Ancestor], [Ancestor, Ancestor]];
}) {
  return (
    <div className="flex items-center gap-4">
      <ParentCard kind={kind} ancestor={parent} />
      <div className="flex flex-col gap-4">
        <GrandparentRow
          grandparent={grandparents[0]}
          parents={greatGrandparents[0]}
        />
        <GrandparentRow
          grandparent={grandparents[1]}
          parents={greatGrandparents[1]}
        />
      </div>
    </div>
  );
}

export function PedigreeTree({ pedigree }: { pedigree: Pedigree }) {
  const g = pedigree.greatGrandparents;
  return (
    <div className="-mx-6 overflow-x-auto px-6 pt-6 pb-4">
      <div className="flex w-max flex-col gap-14">
        <Branch
          kind="SIRE"
          parent={pedigree.sire}
          grandparents={pedigree.sireParents}
          greatGrandparents={[g[0], g[1]]}
        />
        <Branch
          kind="DAM"
          parent={pedigree.dam}
          grandparents={pedigree.damParents}
          greatGrandparents={[g[2], g[3]]}
        />
      </div>
    </div>
  );
}
