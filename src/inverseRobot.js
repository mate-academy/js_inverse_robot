'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const robot2 = {};

  for (const names of Object.entries(robot)) {
    if (names[1] in robot2) {
      return null;
    }
    robot2[names[1]] = names[0];
  }

  return robot2;
}

module.exports = inverseRobot;
