'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotRevers = {};

  for (const key in robot) {
    if (robot[key] in robotRevers) {
      return null;
    }

    robotRevers[robot[key]] = key;
  }

  return robotRevers;
}

module.exports = inverseRobot;
