'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const values = Object.values(robot);
  const newValues = [...new Set(values)];
  const diffLength = values.length - newValues.length;
  const repairRobot = {};

  if (diffLength > 0) {
    return null;
  }

  for (const key in robot) {
    repairRobot[robot[key]] = key;
  }

  return repairRobot;
}

module.exports = inverseRobot;
