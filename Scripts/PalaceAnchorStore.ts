export interface AnchoredCardRecord {
  cardId: string;
  x: number;
  y: number;
  z: number;
  mastered: boolean;
  reviews: number;
}

interface PalaceSnapshot {
  version: number;
  updatedAt: number;
  records: Record<string, AnchoredCardRecord>;
}

const STORAGE_KEY = "lociar_palace_snapshot_v1";

@component
export class PalaceAnchorStore extends BaseScriptComponent {
  private snapshot: PalaceSnapshot = {
    version: 1,
    updatedAt: 0,
    records: {},
  };

  onAwake() {
    this.load();
  }

  public load(): PalaceSnapshot {
    try {
      const store = global.persistentStorageSystem.store;
      if (store.has(STORAGE_KEY)) {
        const raw = store.getString(STORAGE_KEY);
        const parsed = JSON.parse(raw) as PalaceSnapshot;
        if (parsed && parsed.records) {
          this.snapshot = parsed;
        }
      }
    } catch (err) {
      print(`[LociAR] Failed to load palace snapshot: ${err}`);
    }
    return this.snapshot;
  }

  public saveCardState(
    cardId: string,
    worldPos: vec3,
    mastered: boolean,
    reviews: number
  ) {
    this.snapshot.records[cardId] = {
      cardId,
      x: Number(worldPos.x.toFixed(2)),
      y: Number(worldPos.y.toFixed(2)),
      z: Number(worldPos.z.toFixed(2)),
      mastered,
      reviews,
    };
    this.snapshot.updatedAt = Date.now();
    this.persist();
  }

  public getRecord(cardId: string): AnchoredCardRecord | null {
    return this.snapshot.records[cardId] ?? null;
  }

  public getMasteredCount(): number {
    return Object.values(this.snapshot.records).filter((r) => r.mastered).length;
  }

  public resetPalace() {
    this.snapshot = { version: 1, updatedAt: Date.now(), records: {} };
    this.persist();
  }

  private persist() {
    try {
      const store = global.persistentStorageSystem.store;
      store.putString(STORAGE_KEY, JSON.stringify(this.snapshot));
    } catch (err) {
      print(`[LociAR] Failed to save palace snapshot: ${err}`);
    }
  }
}
