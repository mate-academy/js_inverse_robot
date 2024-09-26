'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  for (const key in robot) {
    const newKey = robot[key];

    if (robot[newKey]) {
      return null;
    }

    robot[newKey] = key;
    delete robot[key];
  }

  return robot;
}

module.exports = inverseRobot;
