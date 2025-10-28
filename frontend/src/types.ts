export interface Continent {
  id?: string;
  name: string;
}

export interface Country {
  id?: string;
  code: string;
  name: string;
  emoji: string;
  continent?: Continent;
}

