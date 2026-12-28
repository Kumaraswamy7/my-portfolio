import SkillIcon from "./SkillIcon";

/**
 * A skill/technology tag with its recognizable icon when one is known
 * (Java, React, Python, …). Unknown names stay clean text.
 */
export default function SkillTag({ name, iconSize = 15 }: { name: string; iconSize?: number }) {
  return (
    <span>
      <SkillIcon name={name} size={iconSize} />
      {name}
    </span>
  );
}
