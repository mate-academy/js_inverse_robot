'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const rev = {};

  for (const i in robot) {
    const key = robot[i];

    if (rev.hasOwnProperty(key)) {
      return null;
    }

    rev[key] = i;
  }

  return rev;
}

module.exports = inverseRobot;
