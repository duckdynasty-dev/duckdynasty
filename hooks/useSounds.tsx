const useSounds = () => {
  const createSound = (src: string) =>
    typeof Audio !== "undefined" ? new Audio(src) : null;

  const sounds = {
    hover: createSound("/sfx/btn-hover-select.mp3"),
    btnClick: createSound("/sfx/btn-after-click.mp3"),
    cardHover: createSound("/sfx/card-hover-1.mp3"),
    cardHoverRare: createSound("/sfx/card-hover-2.mp3"),
    cardHoverGolden: createSound("/sfx/card-hover-3.mp3"),
    onClick: createSound("/sfx/onclick.mp3"),
    hatchSfx: createSound("/sfx/hatching-sfx.mp3"),
    congratsFx: createSound("/sfx/congrats-fx.mp3"),
  };

  const play = (key: keyof typeof sounds) => {
    const sound = sounds[key];
    if (!sound) return;
    sound.currentTime = 0;
    sound.play();
  };

  return {
    hover: () => play("hover"),
    btnClick: () => play("btnClick"),
    cardHover: () => play("cardHover"),
    cardHoverRare: () => play("cardHoverRare"),
    cardHoverGolden: () => play("cardHoverGolden"),
    onClick: () => play("onClick"),
    hatchSfx: () => play("hatchSfx"),
    congratsFx: () => play("congratsFx"),
  };
};

export default useSounds;
