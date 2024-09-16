'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};

  Object.keys(robot).forEach(key => {
    inversedRobot[robot[key]] = key;
  });

  return Object.keys(robot).length === Object.keys(inversedRobot).length
    ? inversedRobot
    : null;
}

module.exports = inverseRobot;
