@component
export class HeadLockedHUD extends BaseScriptComponent {
  @input
  cameraObject!: SceneObject;

  @input
  followDistance: number = 75.0; // cm ahead of eyes

  @input
  verticalOffset: number = 14.0; // cm above eye center

  @input
  deadzoneDegrees: number = 18.0;

  @input
  followSpeed: number = 4.5;

  private targetPosition: vec3 = vec3.zero();
  private initialized: boolean = false;

  onAwake() {
    this.createEvent("UpdateEvent").bind(() => this.onUpdate());
  }

  private onUpdate() {
    if (!this.cameraObject) return;

    const camTransform = this.cameraObject.getTransform();
    const camPos = camTransform.getWorldPosition();

    // Flatten camera forward onto horizontal plane for stable horizon ergonomics
    const camForward = camTransform.back;
    camForward.y = 0;
    const flatForward =
      camForward.length > 0.001 ? camForward.normalize() : new vec3(0, 0, -1);

    const desiredPos = camPos
      .add(flatForward.uniformScale(this.followDistance))
      .add(new vec3(0, this.verticalOffset, 0));

    if (!this.initialized) {
      this.targetPosition = desiredPos;
      this.getTransform().setWorldPosition(desiredPos);
      this.initialized = true;
    } else {
      const currentPos = this.getTransform().getWorldPosition();
      const toCurrent = currentPos.sub(camPos);
      toCurrent.y = 0;

      if (toCurrent.length > 0.001) {
        const dot = Math.max(-1, Math.min(1, flatForward.dot(toCurrent.normalize())));
        const angleDeg = (Math.acos(dot) * 180) / Math.PI;
        if (angleDeg > this.deadzoneDegrees) {
          this.targetPosition = desiredPos;
        }
      }

      const nextPos = vec3.lerp(
        currentPos,
        this.targetPosition,
        Math.min(1, getDeltaTime() * this.followSpeed)
      );
      this.getTransform().setWorldPosition(nextPos);
    }

    // Billboard smoothly toward the camera
    const lookDir = camPos.sub(this.getTransform().getWorldPosition());
    lookDir.y = 0;
    if (lookDir.length > 0.001) {
      const targetRot = quat.lookAt(lookDir.normalize(), vec3.up());
      const currentRot = this.getTransform().getWorldRotation();
      this.getTransform().setWorldRotation(
        quat.slerp(currentRot, targetRot, Math.min(1, getDeltaTime() * 6.0))
      );
    }
  }
}
