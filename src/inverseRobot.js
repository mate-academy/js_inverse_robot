'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const invertedRobot = {};

  for (const key in robot) {
    invertedRobot[robot[key]] = key;
  }

  return Object.keys(invertedRobot).length < Object.keys(robot).length
    ? null : invertedRobot;
}

module.exports = inverseRobot;
