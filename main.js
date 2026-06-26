const { Plugin } = require('obsidian');

class WeekNumberPlugin extends Plugin {
  async onload() {
    const statusBarEl = this.addStatusBarItem();
    statusBarEl.setText(`W${this.getISOWeekNumber(new Date())}`);

    this.registerInterval(window.setInterval(() => {
      statusBarEl.setText(`W${this.getISOWeekNumber(new Date())}`);
    }, 1800000));
  }

  getISOWeekNumber(date) {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  }
}

module.exports = WeekNumberPlugin;
