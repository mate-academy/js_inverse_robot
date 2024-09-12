'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const repairStats = {};

  for (const key in robot) {
    if (repairStats.hasOwnProperty(robot[key]) === true) {
      return null;
    }

    repairStats[robot[key]] = key;
  }

  return repairStats;
}

module.exports = inverseRobot;
