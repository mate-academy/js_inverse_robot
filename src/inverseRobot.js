'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robot2 = {};

  Object.entries(robot).forEach(([key, value]) => {
    robot2[value] = key;
  });

  if (Object.keys(robot).length !== Object.keys(robot2).length) {
    return null;
  }

  return robot2;
}

module.exports = inverseRobot;
