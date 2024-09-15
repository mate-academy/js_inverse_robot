'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotInverse = {};

  for (const part in robot) {
    if (robot[part] in robotInverse) {
      return null;
    }
    robotInverse[robot[part]] = part;
  }

  return robotInverse;
}

module.exports = inverseRobot;
