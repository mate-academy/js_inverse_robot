'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotInverse = {};

  for (const key in robot) {
    robotInverse[robot[key]] = key;
  };

  return Object.keys(robotInverse).length !== Object.keys(robot).length
    ? null : robotInverse;
}

module.exports = inverseRobot;
