'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const botto = {};

  for (const key in robot) {
    if (botto.hasOwnProperty(robot[key])) {
      return null;
    }

    const tmp = robot[key];

    botto[tmp] = key;
  }

  return botto;
}

module.exports = inverseRobot;
