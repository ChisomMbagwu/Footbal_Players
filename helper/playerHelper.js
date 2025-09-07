const positionNumberRules = () => {
  return {
    GK: [11],
    CB: [23, 22],
    LB: [20, 21],
    RB: [18, 19],
    DM: [16, 15, 17],
    CM: [14, 13],
    AM: [9, 10, 12],
    LW: [8, 6, 7],
    RW: [3, 4, 5],
    ST: [2, 1],
  };
};

module.exports = { positionNumberRules };