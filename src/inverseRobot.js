'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};

  for (const key in robot) {
    inversedRobot[robot[key]] = key;
  }

  return Object.keys(inversedRobot).length !== Object.keys(robot).length
    ? null : inversedRobot;
}

module.exports = inverseRobot;
