'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const fixedRobot = {};

  if (Object.keys(robot).length === 0) {
    return fixedRobot;
  }

  for (const key in robot) {
    if (Object.keys(fixedRobot).includes(robot[key])) {
      return null;
    }

    fixedRobot[robot[key]] = key;
  }

  return fixedRobot;
}

module.exports = inverseRobot;
