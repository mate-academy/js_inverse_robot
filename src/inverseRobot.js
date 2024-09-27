'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotInverse = {};

  for (const key in robot) {
    if (robot[key] in robotInverse) {
      return null;
    }

    const inverseKey = robot[key];

    robotInverse[inverseKey] = key;
  }

  return robotInverse;
}

module.exports = inverseRobot;
