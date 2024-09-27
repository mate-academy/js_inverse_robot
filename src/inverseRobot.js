'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const repairedRobot = {};
  const repeatedValueFinder = [];

  for (const key in robot) {
    repairedRobot[robot[key]] = key;

    if (repeatedValueFinder.includes(robot[key])) {
      return null;
    }

    repeatedValueFinder.push(robot[key]);
  }

  return repairedRobot;
}

module.exports = inverseRobot;
