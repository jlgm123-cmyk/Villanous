/**
 * Centralized Spanish grammar, pluralization, and article contraction helpers
 * for Disney Villainous UI and chronicle logs.
 */

export function pluralize(count: number, singular: string, plural?: string): string {
  const word = count === 1 ? singular : (plural ?? `${singular}s`);
  return `${count} ${word}`;
}

export function deVillano(name: string): string {
  const trimmed = name.trim();
  if (trimmed === 'El Príncipe Juan') return 'del Príncipe Juan';
  if (trimmed === 'Capitán Garfio') return 'del Capitán Garfio';
  if (trimmed === 'Dr. Facilier') return 'del Dr. Facilier';
  if (trimmed === 'Reina de Corazones') return 'de la Reina de Corazones';
  if (trimmed === 'Reina Malvada') return 'de la Reina Malvada';
  if (trimmed.startsWith('El ')) return `del ${trimmed.slice(3)}`;
  if (trimmed.startsWith('La ')) return `de la ${trimmed.slice(3)}`;
  return `de ${trimmed}`;
}

export function aVillano(name: string): string {
  const trimmed = name.trim();
  if (trimmed === 'El Príncipe Juan') return 'al Príncipe Juan';
  if (trimmed === 'Capitán Garfio') return 'al Capitán Garfio';
  if (trimmed === 'Dr. Facilier') return 'al Dr. Facilier';
  if (trimmed === 'Reina de Corazones') return 'a la Reina de Corazones';
  if (trimmed === 'Reina Malvada') return 'a la Reina Malvada';
  if (trimmed.startsWith('El ')) return `al ${trimmed.slice(3)}`;
  if (trimmed.startsWith('La ')) return `a la ${trimmed.slice(3)}`;
  return `a ${trimmed}`;
}

export function deLocacion(name: string): string {
  const trimmed = name.trim();
  if (trimmed.startsWith('El ')) return `del ${trimmed.slice(3)}`;
  if (trimmed.startsWith('La ')) return `de la ${trimmed.slice(3)}`;
  return `de ${trimmed}`;
}

export function aLocacion(name: string): string {
  const trimmed = name.trim();
  if (trimmed.startsWith('El ')) return `al ${trimmed.slice(3)}`;
  if (trimmed.startsWith('La ')) return `a la ${trimmed.slice(3)}`;
  return `a ${trimmed}`;
}
