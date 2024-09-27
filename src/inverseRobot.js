'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inverse = {};

  for (const key in robot) {
    inverse[robot[key]] = key;
  }

  return (Object.keys(inverse).length === Object.keys(robot).length)
    ? inverse
    : null;
}

module.exports = inverseRobot;
