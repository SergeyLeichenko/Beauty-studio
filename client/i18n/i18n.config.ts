export default () => ({
  pluralRules: {
    uk(choice: number, choicesLength: number) {
      const mod10 = choice % 10;
      const mod100 = choice % 100;

      // 1, 21, 31...
      if (mod10 === 1 && mod100 !== 11) {
        return 0;
      }

      // 2–4, 22–24...
      if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
        return 1;
      }

      // 0, 5–20, 25...
      return choicesLength - 1;
    },
  },
});
