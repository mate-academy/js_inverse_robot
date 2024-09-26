'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotRevert = {};

  for (const key in robot) {
    if (robotRevert.hasOwnProperty([robot[key]])) {
      return null;
    }

    robotRevert[robot[key]] = key;
  }

  return robotRevert;
}

module.exports = inverseRobot;
