'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reversRobot = {};

  Object.keys(robot).forEach(function(value) {
    const key = robot[value];

    reversRobot[key] = value;
  });

  if (Object.keys(robot).length !== Object.keys(reversRobot).length) {
    return null;
  }

  return reversRobot;
}

module.exports = inverseRobot;
