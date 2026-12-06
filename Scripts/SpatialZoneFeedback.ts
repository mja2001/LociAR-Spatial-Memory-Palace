@component
export class SpatialZoneFeedback extends BaseScriptComponent {
  @input
  ringMesh!: RenderMeshVisual;

  @input
  zoneType: string = "mastered"; // "mastered" | "review"

  @input
  idlePulseSpeed: number = 2.4;

  @input
  idlePulseAmplitude: number = 0.05;

  @input
  hoverScaleMultiplier: number = 1.25;

  @input
  dropAudio!: AudioComponent;

  private baseScale: vec3 = vec3.one();
  private isHighlighted: boolean = false;
  private burstTimer: number = 0;

  onAwake() {
    this.baseScale = this.getTransform().getLocalScale();
    this.createEvent("UpdateEvent").bind(() => this.onUpdate());
  }

  public setHighlighted(active: boolean) {
    this.isHighlighted = active;
  }

  public triggerDropFeedback() {
    this.burstTimer = 0.35;
    if (this.dropAudio) {
      this.dropAudio.play(1);
    }
  }

  private onUpdate() {
    const dt = getDeltaTime();
    const t = getTime();

    // Idle breathing + highlight scale target
    const pulse = 1.0 + Math.sin(t * this.idlePulseSpeed) * this.idlePulseAmplitude;
    let targetFactor = this.isHighlighted ? this.hoverScaleMultiplier : pulse;

    if (this.burstTimer > 0) {
      this.burstTimer = Math.max(0, this.burstTimer - dt);
      targetFactor += (this.burstTimer / 0.35) * 0.35;
    }

    const currentScale = this.getTransform().getLocalScale();
    const targetScale = this.baseScale.uniformScale(targetFactor);
    const smoothed = vec3.lerp(currentScale, targetScale, Math.min(1, dt * 10.0));
    this.getTransform().setLocalScale(smoothed);

    // Subtle Y-axis spin for holographic look
    const rot = this.getTransform().getLocalRotation();
    const spinSpeed = this.isHighlighted ? 1.8 : 0.4;
    const deltaRot = quat.angleAxis(dt * spinSpeed, vec3.up());
    this.getTransform().setLocalRotation(rot.multiply(deltaRot));

    // Optional material tint shift on highlight
    if (this.ringMesh && this.ringMesh.mainPass) {
      const glowColor =
        this.zoneType === "mastered"
          ? new vec4(0.15, 0.95, 0.55, this.isHighlighted ? 1.0 : 0.7)
          : new vec4(1.0, 0.72, 0.18, this.isHighlighted ? 1.0 : 0.7);
      this.ringMesh.mainPass.baseColor = glowColor;
    }
  }
}Scripts/SpatialZoneFeedback.ts
