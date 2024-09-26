'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newKolli = {};

  for (const key in robot) {
    if (!newKolli[robot[key]]) {
      newKolli[robot[key]] = key;
    } else {
      return null;
    }
  }

  return newKolli;
  // write code here
}

module.exports = inverseRobot;
