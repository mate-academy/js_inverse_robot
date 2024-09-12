'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let invRobot = {};

  for (const key in robot) {
    if (!(robot[key] in invRobot)) {
      invRobot[`${robot[key]}`] = key;
    } else {
      invRobot = null;
      break;
    }
  }

  return invRobot;
}

module.exports = inverseRobot;
