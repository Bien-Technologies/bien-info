'use client';

type Props = {
  label: string;
  name: string;
  options: readonly string[];
  value: string;
  onSelect: (value: string) => void;
};

export function SegmentedChoice({label, name, options, value, onSelect}: Props) {
  return <fieldset className="segmented" data-choice={name}>
    <legend>{label}</legend>
    <div>{options.map(option =>
      <label key={option}>
        <input type="radio" name={name} value={option} checked={value === option}
          onChange={() => onSelect(option)} />
        {option}
      </label>)}</div>
  </fieldset>;
}
