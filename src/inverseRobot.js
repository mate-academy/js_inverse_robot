'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const duplicates = Object.values(robot);
  const repairedRobot = {};

  if (duplicates.some((item, index) => duplicates.indexOf(item) !== index)) {
    return null;
  }

  for (const key in robot) {
    repairedRobot[robot[key]] = key;
  }

  return repairedRobot;
}

module.exports = inverseRobot;
